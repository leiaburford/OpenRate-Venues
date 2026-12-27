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
      subscription_data: {
        metadata: { venueSlug: venue.slug, tier: input.tier, localSessionId: id },
      },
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
    stripe_subscription_id: string | null;
  }>(
    "select * from checkout_sessions where id = $1 or stripe_session_id = $1 or stripe_subscription_id = $1 limit 1",
    [id],
  );
  return rows[0] ?? null;
}

export async function completeCheckout(sessionId: string): Promise<void> {
  const session = await getCheckoutSession(sessionId);
  if (!session) throw new Error("Checkout session not found.");
  if (session.mode !== "stripe") {
    throw new Error("A paid checkout is required before a listing tier can change.");
  }
  if (session.status === "complete") return;
  await sql(
    `update checkout_sessions set status = 'complete', completed_at = now() where id = $1`,
    [session.id],
  );
  await applyTier(session.venue_slug, session.tier);
}

export async function recordSandboxRequest(sessionId: string): Promise<void> {
  const session = await getCheckoutSession(sessionId);
  if (!session || session.mode !== "sandbox") throw new Error("Sandbox session not found.");
  if (session.status === "requested" || session.status === "applied") return;
  await sql(
    `update checkout_sessions set status = 'requested', completed_at = now() where id = $1`,
    [session.id],
  );
}

export async function listUpgradeRequests() {
  await ensureReady();
  return sql<{
    id: string;
    venue_slug: string;
    email: string;
    tier: string;
    status: string;
    created_at: string | Date;
  }>(
    `select id, venue_slug, email, tier, status, created_at
     from checkout_sessions
     where mode = 'sandbox' and status in ('requested', 'applied')
     order by created_at desc`,
  );
}

export async function applyUpgradeRequest(sessionId: string): Promise<void> {
  const session = await getCheckoutSession(sessionId);
  if (!session || session.mode !== "sandbox") throw new Error("Upgrade request not found.");
  if (session.status === "applied") return;
  if (session.status !== "requested") throw new Error("This upgrade request is not ready to apply.");
  await applyTier(session.venue_slug, session.tier);
  await sql(`update checkout_sessions set status = 'applied' where id = $1`, [session.id]);
}

async function applyTier(venueSlug: string, tier: string): Promise<void> {
  if (tier === "sponsor") {
    await updateVenueFlags(venueSlug, { featured: true, exclusiveCitySponsor: true });
  } else {
    await updateVenueFlags(venueSlug, { featured: true });
  }
}

export async function completeStripeSession(stripeSessionId: string): Promise<void> {
  if (!stripeConfigured()) throw new Error("Stripe is not configured.");
  const stripe = stripeClient();
  const session = await stripe.checkout.sessions.retrieve(stripeSessionId);
  if (session.status !== "complete" || session.payment_status !== "paid") {
    throw new Error("Stripe checkout is not paid.");
  }
  const local = await getCheckoutSession(stripeSessionId);
  if (!local || local.mode !== "stripe") throw new Error("Checkout session not found.");
  const venueSlug = session.metadata?.venueSlug?.trim() ?? "";
  const tier = session.metadata?.tier?.trim() ?? "";
  const localSessionId = session.metadata?.localSessionId?.trim() ?? "";
  if (
    venueSlug !== local.venue_slug ||
    tier !== local.tier ||
    localSessionId !== local.id ||
    !(tier in TIERS)
  ) {
    throw new Error("Stripe checkout does not match the saved upgrade.");
  }
  const subscriptionId =
    typeof session.subscription === "string" ? session.subscription : session.subscription?.id ?? null;
  if (subscriptionId) {
    await sql("update checkout_sessions set stripe_subscription_id = $2 where id = $1", [local.id, subscriptionId]);
  }
  await completeCheckout(stripeSessionId);
}

const DOWNGRADE_STATUSES = new Set(["canceled", "unpaid", "past_due"]);

export async function syncSubscriptionStatus(subscription: Stripe.Subscription, force = false): Promise<void> {
  await ensureReady();
  const status = subscription.status;
  if (!force && !DOWNGRADE_STATUSES.has(status)) return;

  const local = await getCheckoutSession(subscription.id);
  const venueSlug = subscription.metadata?.venueSlug?.trim() || local?.venue_slug || "";
  if (!venueSlug) return;

  if (local && local.venue_slug !== venueSlug) {
    throw new Error("Stripe subscription does not match the saved upgrade.");
  }

  await sql(
    `update venues set featured = false, exclusive_city_sponsor = false, updated_at = now() where slug = $1`,
    [venueSlug],
  );
  if (local) {
    await sql(`update checkout_sessions set status = 'canceled' where id = $1`, [local.id]);
  }
}
