import { randomUUID } from "node:crypto";
import Stripe from "stripe";
import { sql } from "./db";
import { ensureReady } from "./ensure";
import { getVenueBySlug, updateVenueFlags } from "./venues";

export const TIERS = {
  featured: { id: "featured", name: "Featured Venue", amount: 14900, label: "$149/mo" },
  sponsor: { id: "sponsor", name: "Exclusive City Sponsor", amount: 29900, label: "$299/mo" },
} as const;

export type TierId = keyof typeof TIERS;

export function stripeConfigured(): boolean {
  return (process.env.STRIPE_SECRET_KEY?.trim() ?? "") !== "";
}

function stripeClient(): Stripe {
  return new Stripe(process.env.STRIPE_SECRET_KEY!.trim());
}

export async function startCheckout(input: {
  venueSlug: string;
  email: string;
  tier: TierId;
  origin: string;
}): Promise<{ url: string; mode: "stripe" | "sandbox"; sessionId: string }> {
  await ensureReady();
  const venue = await getVenueBySlug(input.venueSlug);
  if (!venue) throw new Error("Choose a venue listing to upgrade.");
  const tier = TIERS[input.tier];
  if (!tier) throw new Error("Unknown sponsorship tier.");

  const id = randomUUID();
  if (stripeConfigured()) {
    const stripe = stripeClient();
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      customer_email: input.email,
      success_url: `${input.origin}/for-venues/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${input.origin}/for-venues?canceled=1`,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "usd",
            unit_amount: tier.amount,
            recurring: { interval: "month" },
            product_data: {
              name: `${tier.name} — ${venue.name}`,
              description: `OpenRate Venues ${tier.name} for ${venue.city}, ${venue.stateCode}`,
            },
          },
        },
      ],
      metadata: { venueSlug: venue.slug, tier: input.tier, localSessionId: id },
    });
    await sql(
      `insert into checkout_sessions (id, venue_id, venue_slug, email, tier, mode, status, stripe_session_id)
       values ($1,$2,$3,$4,$5,'stripe','pending',$6)`,
      [id, venue.id, venue.slug, input.email.toLowerCase(), input.tier, session.id],
    );
    if (!session.url) throw new Error("Stripe did not return a checkout URL.");
    return { url: session.url, mode: "stripe", sessionId: session.id };
  }

  await sql(
    `insert into checkout_sessions (id, venue_id, venue_slug, email, tier, mode, status)
     values ($1,$2,$3,$4,$5,'sandbox','pending')`,
    [id, venue.id, venue.slug, input.email.toLowerCase(), input.tier],
  );
  return { url: `/for-venues/checkout?session=${id}`, mode: "sandbox", sessionId: id };
}

export async function getCheckoutSession(id: string) {
  await ensureReady();
  const rows = await sql<{
    id: string;
    venue_id: string;
    venue_slug: string;
    email: string;
    tier: string;
    mode: string;
    status: string;
    stripe_session_id: string | null;
  }>("select * from checkout_sessions where id = $1 or stripe_session_id = $1 limit 1", [id]);
  return rows[0] ?? null;
}

export async function completeCheckout(sessionId: string): Promise<void> {
  const session = await getCheckoutSession(sessionId);
  if (!session) throw new Error("Checkout session not found.");
  if (session.status === "complete") return;
  await sql(
    `update checkout_sessions set status = 'complete', completed_at = now() where id = $1`,
    [session.id],
  );
  if (session.tier === "sponsor") {
    await updateVenueFlags(session.venue_slug, { featured: true, exclusiveCitySponsor: true });
  } else {
    await updateVenueFlags(session.venue_slug, { featured: true });
  }
}

export async function completeStripeSession(stripeSessionId: string): Promise<void> {
  if (!stripeConfigured()) throw new Error("Stripe is not configured.");
  const stripe = stripeClient();
  const session = await stripe.checkout.sessions.retrieve(stripeSessionId);
  if (session.status !== "complete" && session.payment_status !== "paid") {
    throw new Error("Stripe checkout is not complete.");
  }
  await completeCheckout(stripeSessionId);
}
