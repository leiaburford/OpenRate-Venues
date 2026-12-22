"use client";

import { FormEvent, useState } from "react";

export function InquiryForm({ venueSlug, venueName }: { venueSlug: string; venueName: string }) {
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const [inquiryId, setInquiryId] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("saving");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/inquiries", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        venueSlug,
        name: form.get("name"),
        email: form.get("email"),
        phone: form.get("phone"),
        eventDate: form.get("eventDate"),
        guestCount: Number(form.get("guestCount") || 0) || undefined,
        eventType: form.get("eventType"),
        message: form.get("message"),
      }),
    });
    const data = (await response.json()) as { id?: string; error?: string };
    if (!response.ok) {
      setStatus("error");
      setMessage(data.error || "Could not send the inquiry.");
      return;
    }
    setInquiryId(data.id || "");
    setStatus("done");
  }

  if (status === "done") {
    return (
      <div className="self-start rounded-3xl border border-sage/30 bg-sage/10 p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-sage-deep">Inquiry received</p>
        <h3 className="serif mt-2 text-2xl">Date check requested for {venueName}</h3>
        <p className="mt-3 text-sm leading-6 text-ink-soft">
          Your tour request is saved. Confirmation id <span className="font-medium text-ink">{inquiryId}</span>.
          A coordinator would follow up from this sample listing using the contact details you provided.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3 rounded-3xl border border-line bg-paper p-6">
      <p className="text-xs uppercase tracking-[0.2em] text-ink-soft">Check date & schedule tour</p>
      <h3 className="serif text-2xl">Ask about {venueName}</h3>
      <input name="name" required placeholder="Your name" className="w-full rounded-2xl border border-line bg-alabaster px-3 py-2" />
      <input name="email" type="email" required placeholder="Email" className="w-full rounded-2xl border border-line bg-alabaster px-3 py-2" />
      <input name="phone" placeholder="Phone (optional)" className="w-full rounded-2xl border border-line bg-alabaster px-3 py-2" />
      <div className="grid gap-3 sm:grid-cols-2">
        <input name="eventDate" type="date" className="w-full rounded-2xl border border-line bg-alabaster px-3 py-2" />
        <input name="guestCount" type="number" min={1} placeholder="Guest count" className="w-full rounded-2xl border border-line bg-alabaster px-3 py-2" />
      </div>
      <select name="eventType" className="w-full rounded-2xl border border-line bg-alabaster px-3 py-2" defaultValue="Wedding">
        <option>Wedding</option>
        <option>Rehearsal dinner</option>
        <option>Private event</option>
      </select>
      <textarea name="message" rows={4} placeholder="Tell the venue about your date and questions" className="w-full rounded-2xl border border-line bg-alabaster px-3 py-2" />
      {status === "error" ? <p className="text-sm text-rose">{message}</p> : null}
      <button disabled={status === "saving"} className="w-full rounded-full bg-ink px-4 py-3 text-sm text-paper">
        {status === "saving" ? "Sending…" : "Check Date & Schedule Tour"}
      </button>
    </form>
  );
}
