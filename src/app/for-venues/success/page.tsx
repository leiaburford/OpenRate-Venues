import Link from "next/link";
import { completeStripeSession, getCheckoutSession, stripeConfigured } from "@/lib/checkout";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Upgrade complete",
  description: "Confirmation page for an OpenRate Venues listing upgrade request.",
  alternates: { canonical: "/for-venues/success" },
  robots: { index: false, follow: false },
};

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string; session?: string }>;
}) {
  const params = await searchParams;
  const sessionId = params.session_id || params.session;
  let message = "Your upgrade is recorded.";
  let venueSlug = "";
  let heading = "Listing visibility updated";
  let eyebrow = "Upgrade complete";

  if (sessionId) {
    try {
      if (params.session_id && stripeConfigured()) {
        await completeStripeSession(params.session_id);
      }
      const session = await getCheckoutSession(sessionId);
      venueSlug = session?.venue_slug ?? "";
      if (session?.mode === "sandbox") {
        eyebrow = "Request saved";
        heading = "Upgrade request recorded";
        message =
          session.status === "applied"
            ? "An admin applied this tier to the listing."
            : "The listing stays unchanged until billing is live or an admin applies the requested tier.";
      } else if (session?.status !== "complete") {
        message = "Checkout is not complete yet.";
      }
    } catch (error) {
      message = error instanceof Error ? error.message : "Could not confirm checkout.";
    }
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-16 sm:px-6">
      <p className="text-xs uppercase tracking-[0.2em] text-sage-deep">{eyebrow}</p>
      <h1 className="serif mt-2 text-4xl">{heading}</h1>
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
