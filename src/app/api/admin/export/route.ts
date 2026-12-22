import { isAdminRequest } from "@/lib/auth";
import { toCsv } from "@/lib/csv";
import { listInquiries } from "@/lib/inquiries";
import { listVenues } from "@/lib/venues";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!(await isAdminRequest())) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const kind = new URL(request.url).searchParams.get("kind") || "inquiries";
  if (kind === "outreach") {
    const venues = await listVenues();
    const csv = toCsv(
      venues
        .filter((venue) => !venue.exclusiveCitySponsor)
        .map((venue) => ({
          name: venue.name,
          city: venue.city,
          state: venue.stateCode,
          email: venue.contactEmail,
          phone: venue.contactPhone,
          featured: venue.featured,
          starting_price: venue.startingPrice,
        })),
    );
    return new Response(csv, {
      headers: {
        "content-type": "text/csv; charset=utf-8",
        "content-disposition": "attachment; filename=openrate-outreach.csv",
      },
    });
  }
  const inquiries = await listInquiries();
  const csv = toCsv(
    inquiries.map((inquiry) => ({
      id: inquiry.id,
      created_at: inquiry.createdAt,
      venue: inquiry.venueName,
      name: inquiry.name,
      email: inquiry.email,
      phone: inquiry.phone,
      event_date: inquiry.eventDate,
      guests: inquiry.guestCount,
      status: inquiry.status,
    })),
  );
  return new Response(csv, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": "attachment; filename=openrate-inquiries.csv",
    },
  });
}
