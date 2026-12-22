import { randomUUID } from "node:crypto";
import { sql } from "./db";
import { ensureReady } from "./ensure";
import type { Inquiry } from "./types";
import { getVenueBySlug } from "./venues";

type InquiryRow = {
  id: string;
  venue_id: string;
  venue_slug: string;
  venue_name: string;
  name: string;
  email: string;
  phone: string | null;
  event_date: string | null;
  guest_count: number | null;
  event_type: string | null;
  message: string | null;
  status: string;
  created_at: string | Date;
};

function mapInquiry(row: InquiryRow): Inquiry {
  return {
    id: row.id,
    venueId: row.venue_id,
    venueSlug: row.venue_slug,
    venueName: row.venue_name,
    name: row.name,
    email: row.email,
    phone: row.phone,
    eventDate: row.event_date,
    guestCount: row.guest_count == null ? null : Number(row.guest_count),
    eventType: row.event_type,
    message: row.message,
    status: row.status,
    createdAt: typeof row.created_at === "string" ? row.created_at : row.created_at.toISOString(),
  };
}

export async function createInquiry(input: {
  venueSlug: string;
  name: string;
  email: string;
  phone?: string;
  eventDate?: string;
  guestCount?: number;
  eventType?: string;
  message?: string;
}): Promise<Inquiry> {
  await ensureReady();
  const venue = await getVenueBySlug(input.venueSlug);
  if (!venue) throw new Error("Venue not found");

  const recent = await sql<{ count: string }>(
    `select count(*)::text as count from inquiries
     where email = $1 and created_at > now() - interval '1 hour'`,
    [input.email.toLowerCase()],
  );
  if (Number(recent[0]?.count ?? 0) >= 4) {
    throw new Error("Too many inquiries from this email. Please try again later.");
  }
  const venueRecent = await sql<{ count: string }>(
    `select count(*)::text as count from inquiries
     where venue_slug = $1 and created_at > now() - interval '1 hour'`,
    [venue.slug],
  );
  if (Number(venueRecent[0]?.count ?? 0) >= 20) {
    throw new Error("This listing has too many recent inquiries. Please try again later.");
  }

  const id = randomUUID();
  await sql(
    `insert into inquiries (
      id, venue_id, venue_slug, venue_name, name, email, phone, event_date, guest_count, event_type, message
    ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`,
    [
      id,
      venue.id,
      venue.slug,
      venue.name,
      input.name,
      input.email.toLowerCase(),
      input.phone || null,
      input.eventDate || null,
      input.guestCount ?? null,
      input.eventType || null,
      input.message || null,
    ],
  );
  const rows = await sql<InquiryRow>("select * from inquiries where id = $1", [id]);
  return mapInquiry(rows[0]);
}

export async function listInquiries(): Promise<Inquiry[]> {
  await ensureReady();
  const rows = await sql<InquiryRow>("select * from inquiries order by created_at desc");
  return rows.map(mapInquiry);
}

export async function updateInquiryStatus(id: string, status: string): Promise<void> {
  await ensureReady();
  await sql("update inquiries set status = $2 where id = $1", [id, status]);
}
