import type { Inquiry } from "./types";

function configured(name: string): string {
  return process.env[name]?.trim() ?? "";
}

export async function notifyLead(inquiry: Inquiry): Promise<void> {
  await Promise.all([sendWebhook(inquiry), sendEmail(inquiry)]);
}

async function sendWebhook(inquiry: Inquiry): Promise<void> {
  const endpoint = configured("LEAD_WEBHOOK_URL");
  if (!endpoint) return;
  try {
    const url = new URL(endpoint);
    if (url.protocol !== "https:" && url.protocol !== "http:") {
      console.error("lead webhook skipped: unsupported URL");
      return;
    }
    const response = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        id: inquiry.id,
        venueSlug: inquiry.venueSlug,
        venueName: inquiry.venueName,
        name: inquiry.name,
        email: inquiry.email,
        phone: inquiry.phone,
        eventDate: inquiry.eventDate,
        guestCount: inquiry.guestCount,
        eventType: inquiry.eventType,
        message: inquiry.message,
        createdAt: inquiry.createdAt,
      }),
    });
    if (!response.ok) console.error("lead webhook failed", response.status);
  } catch {
    console.error("lead webhook failed");
  }
}

async function sendEmail(inquiry: Inquiry): Promise<void> {
  const apiKey = configured("RESEND_API_KEY");
  const from = configured("FROM_EMAIL");
  const to = configured("LEAD_NOTIFY_EMAIL");
  if (!apiKey || !from || !to) {
    if (apiKey || from || to) console.error("lead email skipped: RESEND_API_KEY, FROM_EMAIL, and LEAD_NOTIFY_EMAIL are all required");
    return;
  }
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: `Bearer ${apiKey}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `Tour inquiry for ${inquiry.venueName}`,
        text: [
          `Venue: ${inquiry.venueName}`,
          `Name: ${inquiry.name}`,
          `Email: ${inquiry.email}`,
          `Phone: ${inquiry.phone ?? ""}`,
          `Date: ${inquiry.eventDate ?? ""}`,
          `Guests: ${inquiry.guestCount ?? ""}`,
          `Event: ${inquiry.eventType ?? ""}`,
          `Message: ${inquiry.message ?? ""}`,
          `Inquiry id: ${inquiry.id}`,
        ].join("\n"),
      }),
    });
    if (!response.ok) console.error("lead email failed", response.status);
  } catch {
    console.error("lead email failed");
  }
}
