import Stripe from "stripe";
import { completeStripeSession } from "@/lib/checkout";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET?.trim() ?? "";
  const key = process.env.STRIPE_SECRET_KEY?.trim() ?? "";
  if (!secret || !key) {
    return Response.json({ error: "Stripe webhook is not configured." }, { status: 503 });
  }
  const stripe = new Stripe(key);
  const signature = request.headers.get("stripe-signature");
  if (!signature) return Response.json({ error: "Missing signature." }, { status: 400 });
  const payload = await request.text();
  try {
    const event = stripe.webhooks.constructEvent(payload, signature, secret);
    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      await completeStripeSession(session.id);
    }
    return Response.json({ received: true });
  } catch {
    return Response.json({ error: "Invalid webhook." }, { status: 400 });
  }
}
