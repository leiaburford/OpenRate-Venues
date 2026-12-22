import { notFound } from "next/navigation";
import { getCheckoutSession, TIERS, type TierId } from "@/lib/checkout";
import { getVenueBySlug } from "@/lib/venues";

export const dynamic = "force-dynamic";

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
      <p className="text-xs uppercase tracking-[0.2em] text-ink-soft">Sandbox checkout</p>
      <h1 className="serif mt-2 text-4xl">Preview billing</h1>
      <p className="mt-3 text-sm leading-6 text-ink-soft">
        Stripe keys are not configured, so this sandbox checkout completes the upgrade without charging a card.
      </p>
      <div className="mt-8 rounded-3xl border border-line bg-paper p-6">
        <p className="text-sm text-ink-soft">Venue</p>
        <p className="serif text-2xl">{venue?.name ?? checkout.venue_slug}</p>
        <p className="mt-4 text-sm text-ink-soft">Tier</p>
        <p className="text-lg">{tier ? `${tier.name} · ${tier.label}` : checkout.tier}</p>
        <p className="mt-4 text-sm text-ink-soft">Billing email</p>
        <p>{checkout.email}</p>
        {checkout.status === "complete" ? (
          <p className="mt-6 text-sm text-sage-deep">This sandbox session is already complete.</p>
        ) : (
          <form action="/api/checkout/sandbox" method="post" className="mt-6">
            <input type="hidden" name="session" value={checkout.id} />
            <button className="w-full rounded-full bg-ink px-4 py-3 text-sm text-paper">Complete sandbox upgrade</button>
          </form>
        )}
      </div>
    </div>
  );
}
