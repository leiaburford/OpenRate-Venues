import { notFound } from "next/navigation";
import { getCheckoutSession, TIERS, type TierId } from "@/lib/checkout";
import { getVenueBySlug } from "@/lib/venues";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Preview checkout",
  description: "Preview checkout for OpenRate Venues listing upgrades when Stripe keys are not configured.",
  alternates: { canonical: "/for-venues/checkout" },
  robots: { index: false, follow: false },
};

export default async function SandboxCheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ session?: string }>;
}) {
  const { session } = await searchParams;
  if (!session) notFound();
  const checkout = await getCheckoutSession(session);
  if (!checkout || checkout.mode !== "sandbox") notFound();
  const venue = await getVenueBySlug(checkout.venue_slug);
  const tier = TIERS[checkout.tier as TierId];

  return (
    <div className="mx-auto max-w-xl px-4 py-16 sm:px-6">
      <p className="text-xs uppercase tracking-[0.2em] text-ink-soft">Preview checkout</p>
      <h1 className="serif mt-2 text-4xl">Preview billing</h1>
      <p className="mt-3 text-sm leading-6 text-ink-soft">
        Stripe keys are not configured, so this preview checkout saves the upgrade request without charging a card. The listing stays unchanged until billing is live or an admin applies the tier.
      </p>
      <div className="mt-8 rounded-3xl border border-line bg-paper p-6">
        <p className="text-sm text-ink-soft">Venue</p>
        <p className="serif text-2xl">{venue?.name ?? checkout.venue_slug}</p>
        <p className="mt-4 text-sm text-ink-soft">Tier</p>
        <p className="text-lg">{tier ? `${tier.name} · ${tier.label}` : checkout.tier}</p>
        <p className="mt-4 text-sm text-ink-soft">Billing email</p>
        <p>{checkout.email}</p>
        {checkout.status === "requested" || checkout.status === "applied" ? (
          <p className="mt-6 text-sm text-sage-deep">This preview request is already saved.</p>
        ) : (
          <form action="/api/checkout/sandbox" method="post" className="mt-6">
            <input type="hidden" name="session" value={checkout.id} />
            <button className="w-full rounded-full bg-ink px-4 py-3 text-sm text-paper">Save upgrade request</button>
          </form>
        )}
      </div>
    </div>
  );
}
