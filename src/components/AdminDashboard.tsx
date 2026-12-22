"use client";

import { FormEvent, useState } from "react";
import type { Inquiry, Venue } from "@/lib/types";

type UpgradeRequest = {
  id: string;
  venueSlug: string;
  email: string;
  tier: string;
  status: string;
};

export function AdminDashboard({
  inquiries,
  venues,
  upgrades,
}: {
  inquiries: Inquiry[];
  venues: Venue[];
  upgrades: UpgradeRequest[];
}) {
  const [message, setMessage] = useState("");

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.reload();
  }

  async function updateVenue(event: FormEvent<HTMLFormElement>, slug: string) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/venues", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        slug,
        featured: form.get("featured") === "on",
        exclusiveCitySponsor: form.get("exclusiveCitySponsor") === "on",
      }),
    });
    setMessage(response.ok ? `Updated ${slug}` : "Could not update venue.");
    if (response.ok) window.location.reload();
  }

  async function applyUpgrade(sessionId: string) {
    const response = await fetch("/api/admin/upgrades", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ sessionId }),
    });
    setMessage(response.ok ? "Upgrade applied." : "Could not apply upgrade.");
    if (response.ok) window.location.reload();
  }

  async function importCsv(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/import", { method: "POST", body: form });
    const data = (await response.json()) as { imported?: number; errors?: string[]; error?: string };
    setMessage(data.error || `Imported ${data.imported ?? 0}. ${(data.errors ?? []).join(" ")}`);
    if (response.ok) window.location.reload();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-ink-soft">Admin</p>
          <h1 className="serif mt-2 text-4xl">OpenRate desk</h1>
        </div>
        <button onClick={logout} className="rounded-full border border-line px-4 py-2 text-sm">
          Sign out
        </button>
      </div>
      {message ? <p className="mt-4 text-sm text-sage-deep">{message}</p> : null}

      <section className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="serif text-3xl">Tour inquiries</h2>
          <a href="/api/admin/export?kind=inquiries" className="text-sm underline decoration-champagne underline-offset-4">
            Export inquiries
          </a>
        </div>
        <div className="mt-4 overflow-x-auto rounded-3xl border border-line bg-paper">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-ivory">
              <tr>
                <th className="px-4 py-3">When</th>
                <th className="px-4 py-3">Venue</th>
                <th className="px-4 py-3">Guest</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {inquiries.length === 0 ? (
                <tr>
                  <td className="px-4 py-4 text-ink-soft" colSpan={5}>
                    No inquiries yet.
                  </td>
                </tr>
              ) : (
                inquiries.map((inquiry) => (
                  <tr key={inquiry.id} className="border-t border-line">
                    <td className="px-4 py-3">{inquiry.createdAt.replace("T", " ").slice(0, 19)}</td>
                    <td className="px-4 py-3">{inquiry.venueName}</td>
                    <td className="px-4 py-3">
                      {inquiry.name}
                      <div className="text-ink-soft">{inquiry.email}</div>
                    </td>
                    <td className="px-4 py-3">{inquiry.eventDate || "—"}</td>
                    <td className="px-4 py-3">{inquiry.status}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="serif text-3xl">Upgrade requests</h2>
        <div className="mt-4 space-y-3">
          {upgrades.length === 0 ? (
            <p className="text-sm text-ink-soft">No preview upgrade requests yet.</p>
          ) : (
            upgrades.map((upgrade) => (
              <div
                key={upgrade.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-paper px-4 py-3"
              >
                <div>
                  <p className="font-medium">{upgrade.venueSlug}</p>
                  <p className="text-sm text-ink-soft">
                    {upgrade.tier} · {upgrade.email} · {upgrade.status}
                  </p>
                </div>
                {upgrade.status === "requested" ? (
                  <button
                    onClick={() => applyUpgrade(upgrade.id)}
                    className="rounded-full bg-ink px-3 py-1 text-sm text-paper"
                  >
                    Apply tier
                  </button>
                ) : null}
              </div>
            ))
          )}
        </div>
      </section>

      <section className="mt-12">
        <div className="flex items-center justify-between">
          <h2 className="serif text-3xl">Listings & tiers</h2>
          <a href="/api/admin/export?kind=outreach" className="text-sm underline decoration-champagne underline-offset-4">
            Export outreach list
          </a>
        </div>
        <div className="mt-4 space-y-3">
          {venues.map((venue) => (
            <form
              key={venue.id}
              onSubmit={(event) => updateVenue(event, venue.slug)}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-paper px-4 py-3"
            >
              <div>
                <p className="font-medium">{venue.name}</p>
                <p className="text-sm text-ink-soft">
                  {venue.city}, {venue.stateCode}
                </p>
              </div>
              <label className="text-sm">
                <input type="checkbox" name="featured" defaultChecked={venue.featured} className="mr-2" />
                Featured
              </label>
              <label className="text-sm">
                <input type="checkbox" name="exclusiveCitySponsor" defaultChecked={venue.exclusiveCitySponsor} className="mr-2" />
                City sponsor
              </label>
              <button className="rounded-full bg-ink px-3 py-1 text-sm text-paper">Save</button>
            </form>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-3xl border border-line bg-paper p-6">
        <h2 className="serif text-3xl">Import venues CSV</h2>
        <p className="mt-2 text-sm text-ink-soft">
          Required columns: name, city, state, state_code, style_slug, saturday_price.
        </p>
        <form onSubmit={importCsv} className="mt-4 flex flex-wrap items-center gap-3">
          <input type="file" name="file" accept=".csv,text/csv" required />
          <button className="rounded-full bg-ink px-4 py-2 text-sm text-paper">Import</button>
        </form>
      </section>
    </div>
  );
}
