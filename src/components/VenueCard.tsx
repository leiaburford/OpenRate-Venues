import Link from "next/link";
import { money } from "@/lib/format";
import type { Venue } from "@/lib/types";
import { VenueArt } from "./VenueArt";

export function VenueCard({ venue }: { venue: Venue }) {
  return (
    <article className="overflow-hidden rounded-3xl border border-line bg-paper shadow-[0_12px_40px_rgba(43,40,36,0.06)]">
      <Link href={`/venues/${venue.slug}`} className="block">
        <VenueArt styleSlug={venue.styleSlug} name={venue.style} />
        <div className="space-y-3 p-5">
          <div className="flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.16em]">
            {venue.isSample ? <span className="rounded-full bg-ivory px-2 py-1 text-ink-soft">Sample listing</span> : null}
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
              <dd className="font-medium">
                {money(venue.saturdayPeakMin)}–{money(venue.saturdayPeakMax)}
              </dd>
            </div>
            <div>
              <dt className="text-ink-soft">Guests</dt>
              <dd className="font-medium">
                {venue.minGuests}–{venue.maxGuests}
              </dd>
            </div>
            <div>
              <dt className="text-ink-soft">BYO</dt>
              <dd className="font-medium">
                {venue.byoCatering || venue.byoAlcohol
                  ? `${venue.byoCatering ? "Catering" : ""}${venue.byoCatering && venue.byoAlcohol ? " · " : ""}${venue.byoAlcohol ? "Bar" : ""}`
                  : "In-house"}
              </dd>
            </div>
          </dl>
        </div>
      </Link>
    </article>
  );
}
