import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContextLinks } from "@/components/ContextLinks";
import { CostBreakdown } from "@/components/CostBreakdown";
import { JsonLd } from "@/components/JsonLd";
import { RankingGuide } from "@/components/RankingGuide";
import { VenueCard } from "@/components/VenueCard";
import { rankingGuide } from "@/lib/ranking";
import { mainCityName, styleMetadata } from "@/lib/seo";
import { STYLES } from "@/lib/types";
import { costBreakdown, listVenues } from "@/lib/venues";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ style: string }> }): Promise<Metadata> {
  const { style } = await params;
  const match = STYLES.find((item) => item.slug === style);
  if (!match) return {};
  const venues = await listVenues({ style });
  const cityCounts = new Map<string, number>();
  for (const venue of venues) cityCounts.set(venue.city, (cityCounts.get(venue.city) ?? 0) + 1);
  return styleMetadata(
    match.slug,
    match.name,
    mainCityName([...cityCounts.entries()].map(([city, count]) => ({ city, count }))),
  );
}

export default async function StylePage({ params }: { params: Promise<{ style: string }> }) {
  const { style } = await params;
  const match = STYLES.find((item) => item.slug === style);
  if (!match) notFound();
  const [venues, costs] = await Promise.all([listVenues({ style }), costBreakdown({ style })]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `${match.name} wedding venues`,
        }}
      />
      <p className="text-xs uppercase tracking-[0.2em] text-ink-soft">Venue style</p>
      <h1 className="serif mt-2 text-4xl sm:text-5xl">{rankingGuide(`/styles/${style}`)?.h1 ?? `${match.name} venues`}</h1>
      <p className="mt-3 max-w-2xl text-ink-soft">
        Compare published starting prices and Saturday peak ranges for {match.name.toLowerCase()} listings.
      </p>
      <ContextLinks path={`/styles/${style}`} />
      <RankingGuide path={`/styles/${style}`} />
      <div className="mt-8">
        <CostBreakdown title={`${match.name} cost breakdown`} data={costs} />
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {venues.map((venue) => (
          <VenueCard key={venue.id} venue={venue} />
        ))}
      </div>
    </div>
  );
}
