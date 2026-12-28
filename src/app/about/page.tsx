import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "OpenRate Venues is an independent wedding-venue pricing directory. Starting prices, Saturday ranges, guest capacity, and BYO policies are published up front.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <p className="text-xs uppercase tracking-[0.2em] text-ink-soft">About</p>
      <h1 className="serif mt-2 text-4xl sm:text-5xl">An independent wedding-venue pricing directory</h1>
      <p className="mt-5 text-lg leading-8 text-ink-soft">
        OpenRate Venues publishes wedding and private-event venue rates so couples can compare starting prices
        before anyone asks them to book a sales call.
      </p>

      <section className="mt-10 space-y-4 text-base leading-7 text-ink-soft">
        <p>
          The directory is independent. It is not a venue, planner, or booking desk. Each listing is meant to
          show the public rate card: weekday through Sunday starting prices, Saturday peak and off-peak ranges,
          guest capacity, included hours, and BYO catering or bar policies.
        </p>
        <p>
          Rates are published from venue sources. Blank fields stay blank instead of being filled with guessed
          numbers. If a venue has not published a figure, the listing says to contact the venue.
        </p>
        <p>
          Venues can claim a listing and upgrade visibility. Paid placement can change sort order. It does not
          hide the public rate card.
        </p>
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/directory" className="rounded-full bg-ink px-4 py-2 text-sm text-paper">
          Browse the directory
        </Link>
        <Link
          href="/for-venues"
          className="rounded-full border border-line bg-paper px-4 py-2 text-sm text-ink-soft hover:border-champagne"
        >
          For venues
        </Link>
      </div>
    </div>
  );
}
