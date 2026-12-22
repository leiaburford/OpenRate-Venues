import Link from "next/link";
import { guestLabel, money, rangeLabel } from "@/lib/format";
import type { Venue } from "@/lib/types";
import { VenueArt } from "./VenueArt";

function byoLabel(venue: Venue): string {
  if (venue.byoCatering == null && venue.byoAlcohol == null) return "Contact venue";
  const parts = [
    venue.byoCatering ? "Catering" : null,
    venue.byoAlcohol ? "Bar" : null,
  ].filter(Boolean);
  if (parts.length) return parts.join(" · ");
  if (venue.byoCatering === false || venue.byoAlcohol === false) return "In-house";
  return "Contact venue";
}

export function VenueCard({ venue }: { venue: Venue }) {
  return (
    <article className="overflow-hidden rounded-3xl border border-line bg-paper shadow-[0_12px_40px_rgba(43,40,36,0.06)]">
      <Link href={`/venues/${venue.slug}`} className="block">
        <VenueArt styleSlug={venue.styleSlug} name={venue.style} />
        <div className="space-y-3 p-5">
          <div className="flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.16em]">
            {venue.exclusiveCitySponsor ? (
              <span className="rounded-full bg-champagne/30 px-2 py-1 text-champagne-deep">City sponsor</span>
            ) : venue.featured ? (
              <span className="rounded-full bg-sage/15 px-2 py-1 text-sage-deep">Featured</span>
            ) : null}
          </div>
          <div>
            <h3 className="serif text-2xl leading-tight">{venue.name}</h3>
            <p className="mt-1 text-sm text-ink-soft">
              {venue.city}, {venue.stateCode} · {venue.style}
            </p>
          </div>
          <p className="text-sm leading-6 text-ink-soft">{venue.tagline}</p>
          <dl className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <dt className="text-ink-soft">Starts at</dt>
              <dd className="font-medium">{money(venue.startingPrice)}</dd>
            </div>
            <div>
              <dt className="text-ink-soft">Saturday peak</dt>
              <dd className="font-medium">{rangeLabel(venue.saturdayPeakMin, venue.saturdayPeakMax)}</dd>
            </div>
            <div>
              <dt className="text-ink-soft">Guests</dt>
              <dd className="font-medium">{guestLabel(venue.minGuests, venue.maxGuests)}</dd>
            </div>
            <div>
              <dt className="text-ink-soft">BYO</dt>
              <dd className="font-medium">{byoLabel(venue)}</dd>
            </div>
          </dl>
        </div>
      </Link>
      {venue.website ? (
        <p className="px-5 pb-5 text-sm">
          <a href={venue.website} target="_blank" rel="noopener noreferrer" className="underline decoration-champagne underline-offset-4">
            Venue website
          </a>
        </p>
      ) : null}
    </article>
  );
}
