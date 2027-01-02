import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContextLinks } from "@/components/ContextLinks";
import { InquiryForm } from "@/components/InquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { RankingGuide } from "@/components/RankingGuide";
import { VenueArt } from "@/components/VenueArt";
import { guestLabel, money, rangeLabel } from "@/lib/format";
import { rankingGuide } from "@/lib/ranking";
import { venueMetadata } from "@/lib/seo";
import { getVenueBySlug } from "@/lib/venues";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const venue = await getVenueBySlug(slug);
  if (!venue) return {};
  return venueMetadata(venue);
}

export default async function VenuePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const venue = await getVenueBySlug(slug);
  if (!venue) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "EventVenue",
          name: venue.name,
          description: venue.description,
          address: {
            "@type": "PostalAddress",
            addressLocality: venue.city,
            addressRegion: venue.stateCode,
            addressCountry: "US",
          },
          ...(venue.maxGuests != null ? { maximumAttendeeCapacity: venue.maxGuests } : {}),
          ...(venue.website ? { url: venue.website } : {}),
        }}
      />
      <div className="overflow-hidden rounded-[2rem] border border-line bg-paper">
        <VenueArt styleSlug={venue.styleSlug} name={venue.style} />
        <div className="grid gap-10 p-6 lg:grid-cols-[1.4fr_0.8fr] lg:p-10">
          <div>
            <div className="flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.16em]">
              {venue.exclusiveCitySponsor ? <span className="rounded-full bg-champagne/30 px-2 py-1">City sponsor</span> : null}
              {venue.featured ? <span className="rounded-full bg-sage/15 px-2 py-1">Featured</span> : null}
            </div>
            <h1 className="serif mt-4 text-4xl sm:text-5xl">{rankingGuide(`/venues/${venue.slug}`)?.h1 ?? venue.name}</h1>
            <p className="mt-2 text-ink-soft">
              {venue.city}, {venue.state} · {venue.style}
            </p>
            <p className="mt-5 max-w-2xl leading-7 text-ink-soft">{venue.description}</p>
            {venue.website ? (
              <p className="mt-3 text-sm">
                <a href={venue.website} target="_blank" rel="noopener noreferrer" className="underline decoration-champagne underline-offset-4">
                  Visit venue website
                </a>
              </p>
            ) : null}
            {venue.contactPhone || venue.contactEmail ? (
              <p className="mt-2 text-sm text-ink-soft">
                {[venue.contactPhone, venue.contactEmail].filter(Boolean).join(" · ")}
              </p>
            ) : null}

            <section className="mt-8">
              <h2 className="serif text-3xl">Transparent rate card</h2>
              <div className="mt-4 overflow-hidden rounded-3xl border border-line">
                <table className="w-full text-left text-sm">
                  <tbody>
                    {[
                      ["Weekday starting", money(venue.weekdayPrice)],
                      ["Friday starting", money(venue.fridayPrice)],
                      ["Saturday starting", money(venue.saturdayPrice)],
                      ["Sunday starting", money(venue.sundayPrice)],
                      ["Saturday peak range", rangeLabel(venue.saturdayPeakMin, venue.saturdayPeakMax)],
                      ["Saturday off-peak range", rangeLabel(venue.saturdayOffpeakMin, venue.saturdayOffpeakMax)],
                      ["Included hours", venue.includedHours == null ? "Contact venue" : `${venue.includedHours} hours`],
                      ["Guest capacity", guestLabel(venue.minGuests, venue.maxGuests)],
                      ["BYO catering", venue.byoCatering == null ? "Contact venue" : venue.byoCatering ? "Allowed" : "In-house or preferred only"],
                      ["BYO alcohol", venue.byoAlcohol == null ? "Contact venue" : venue.byoAlcohol ? "Allowed with licensed service" : "In-house bar"],
                      ["Indoor / outdoor", venue.indoor == null && venue.outdoor == null ? "Contact venue" : `${venue.indoor ? "Indoor" : venue.indoor === false ? "No indoor" : "Contact venue"} · ${venue.outdoor ? "Outdoor" : venue.outdoor === false ? "No outdoor" : "Contact venue"}`],
                      ...(venue.pricingBasis ? [["Pricing basis", venue.pricingBasis]] : []),
                    ].map(([label, value]) => (
                      <tr key={label} className="border-b border-line last:border-0">
                        <th className="bg-ivory px-4 py-3 font-medium">{label}</th>
                        <td className="px-4 py-3">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {venue.amenities.length ? (
              <section className="mt-8">
                <h2 className="serif text-3xl">Included on site</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {venue.amenities.map((item) => (
                    <li key={item} className="rounded-full bg-ivory px-3 py-1 text-sm">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
            <ContextLinks path={`/venues/${venue.slug}`} />
            <RankingGuide path={`/venues/${venue.slug}`} />
          </div>
          <div className="self-start">
            <InquiryForm venueSlug={venue.slug} venueName={venue.name} />
          </div>
        </div>
      </div>
    </div>
  );
}
