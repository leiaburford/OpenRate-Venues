import Link from "next/link";
import { completeStripeSession, getCheckoutSession, stripeConfigured } from "@/lib/checkout";

export const dynamic = "force-dynamic";

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string; session?: string }>;
}) {
  const params = await searchParams;
  const sessionId = params.session_id || params.session;
  let message = "Your upgrade is recorded.";
  let venueSlug = "";

  if (sessionId) {
    try {
      if (params.session_id && stripeConfigured()) {
        await completeStripeSession(params.session_id);
      }
      const session = await getCheckoutSession(sessionId);
      venueSlug = session?.venue_slug ?? "";
      if (session?.status !== "complete" && session?.mode === "sandbox") {
        message = "Sandbox session found. Complete checkout to apply the tier.";
      }
    } catch (error) {
      message = error instanceof Error ? error.message : "Could not confirm checkout.";
    }
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-16 sm:px-6">
      <p className="text-xs uppercase tracking-[0.2em] text-sage-deep">Upgrade complete</p>
      <h1 className="serif mt-2 text-4xl">Listing visibility updated</h1>
      <p className="mt-4 leading-7 text-ink-soft">{message}</p>
      <div className="mt-8 flex gap-3">
        {venueSlug ? (
          <Link href={`/venues/${venueSlug}`} className="rounded-full bg-ink px-4 py-2 text-sm text-paper">
            View listing
          </Link>
        ) : null}
        <Link href="/directory" className="rounded-full border border-line px-4 py-2 text-sm">
          Back to directory
        </Link>
      </div>
    </div>
  );
}
