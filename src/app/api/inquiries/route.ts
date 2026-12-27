import { assertSameOriginMutation } from "@/lib/auth";
import { createInquiry } from "@/lib/inquiries";
import { notifyLead } from "@/lib/lead-notify";
import { clientKey, tooManyRequests } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

function clean(value: unknown, max: number): string {
  return String(value ?? "")
    .trim()
    .slice(0, max);
}

export async function POST(request: Request) {
  const blocked = assertSameOriginMutation(request);
  if (blocked) return blocked;
  if (await tooManyRequests(`inquiry:${clientKey(request)}`, 6, 10 * 60)) {
    return Response.json({ error: "Too many inquiries. Please try again later." }, { status: 429 });
  }
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const venueSlug = clean(body.venueSlug, 80);
    const name = clean(body.name, 80);
    const email = clean(body.email, 120).toLowerCase();
    if (!venueSlug || !name || !email || !email.includes("@")) {
      return Response.json({ error: "Name, email, and venue are required." }, { status: 400 });
    }
    if (await tooManyRequests(`inquiry:${clientKey(request)}:${venueSlug}`, 4, 60 * 60)) {
      return Response.json({ error: "Too many inquiries for this listing. Please try again later." }, { status: 429 });
    }
    const inquiry = await createInquiry({
      venueSlug,
      name,
      email,
      phone: clean(body.phone, 40) || undefined,
      eventDate: clean(body.eventDate, 20) || undefined,
      guestCount: Number(body.guestCount) || undefined,
      eventType: clean(body.eventType, 40) || undefined,
      message: clean(body.message, 2000) || undefined,
    });
    await notifyLead(inquiry);
    return Response.json({ id: inquiry.id, ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not save inquiry.";
    const status = message.includes("Too many") ? 429 : 400;
    return Response.json({ error: message }, { status });
  }
}
