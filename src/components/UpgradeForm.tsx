"use client";

import { FormEvent, useState } from "react";

type VenueOption = { slug: string; name: string; city: string; stateCode: string };

export function UpgradeForm({ venues }: { venues: VenueOption[] }) {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        venueSlug: form.get("venueSlug"),
        email: form.get("email"),
        tier: form.get("tier"),
      }),
    });
    const data = (await response.json()) as { url?: string; error?: string };
    if (!response.ok || !data.url) {
      setPending(false);
      setError(data.error || "Could not start checkout.");
      return;
    }
    window.location.href = data.url;
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-3xl border border-line bg-paper p-6">
      <h2 className="serif text-3xl">Claim & upgrade a listing</h2>
      <p className="text-sm leading-6 text-ink-soft">
        Choose a sample venue, pick a recurring tier, and complete checkout. If Stripe keys are not configured,
        OpenRate Venues saves the upgrade request until billing is live or an admin applies the tier.
      </p>
      <label className="block text-sm">
        Venue
        <select name="venueSlug" required className="mt-1 w-full rounded-2xl border border-line bg-alabaster px-3 py-2">
          {venues.map((venue) => (
            <option key={venue.slug} value={venue.slug}>
              {venue.name} · {venue.city}, {venue.stateCode}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm">
        Billing email
        <input name="email" type="email" required className="mt-1 w-full rounded-2xl border border-line bg-alabaster px-3 py-2" />
      </label>
      <fieldset className="space-y-2 text-sm">
        <legend className="mb-1">Tier</legend>
        <label className="flex items-center gap-2">
          <input type="radio" name="tier" value="featured" defaultChecked />
          Featured Venue — $149/mo
        </label>
        <label className="flex items-center gap-2">
          <input type="radio" name="tier" value="sponsor" />
          Exclusive City Sponsor — $299/mo
        </label>
      </fieldset>
      {error ? <p className="text-sm text-rose">{error}</p> : null}
      <button disabled={pending} className="rounded-full bg-ink px-5 py-3 text-sm text-paper">
        {pending ? "Starting checkout…" : "Continue to checkout"}
      </button>
    </form>
  );
}
