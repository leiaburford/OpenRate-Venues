import { UpgradeForm } from "@/components/UpgradeForm";
import { stripeConfigured } from "@/lib/checkout";
import { listVenues } from "@/lib/venues";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "For venues",
  description: "Claim a listing and upgrade to Featured Venue or Exclusive City Sponsor.",
  alternates: { canonical: "/for-venues" },
};

export default async function ForVenuesPage({
  searchParams,
}: {
  searchParams: Promise<{ canceled?: string }>;
}) {
  const params = await searchParams;
  const venues = await listVenues();
  const stripe = stripeConfigured();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="text-xs uppercase tracking-[0.2em] text-ink-soft">For venues</p>
      <h1 className="serif mt-2 max-w-3xl text-4xl sm:text-5xl">Claim a listing. Keep the rate card public.</h1>
      <p className="mt-4 max-w-2xl leading-7 text-ink-soft">
        OpenRate Venues is a faceless directory. Venues can claim a listing and upgrade visibility without
        hiding prices behind a sales call.
      </p>
      {params.canceled ? <p className="mt-4 text-sm text-rose">Checkout was canceled. You can start again below.</p> : null}
      <p className="mt-3 text-sm text-ink-soft">
        Billing mode: {stripe ? "Stripe Checkout is configured." : "Preview checkout saves upgrade requests until Stripe keys are set."}
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <article className="rounded-3xl border border-line bg-paper p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-sage-deep">Featured Venue</p>
          <h2 className="serif mt-2 text-4xl">$149/mo</h2>
          <ul className="mt-4 space-y-2 text-sm leading-6 text-ink-soft">
            <li>Featured placement on the homepage and directory</li>
            <li>Priority sort above standard listings</li>
            <li>Rate card stays fully public</li>
          </ul>
        </article>
        <article className="rounded-3xl border border-champagne bg-paper p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-champagne-deep">Exclusive City Sponsor</p>
          <h2 className="serif mt-2 text-4xl">$299/mo</h2>
          <ul className="mt-4 space-y-2 text-sm leading-6 text-ink-soft">
            <li>Top placement for the venue city</li>
            <li>Includes Featured Venue visibility</li>
            <li>One exclusive sponsor treatment per city listing</li>
          </ul>
        </article>
      </div>

      <div className="mt-10">
        <UpgradeForm
          venues={venues.map((venue) => ({
            slug: venue.slug,
            name: venue.name,
            city: venue.city,
            stateCode: venue.stateCode,
          }))}
        />
      </div>
    </div>
  );
}
