import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContextLinks } from "@/components/ContextLinks";
import { CostBreakdown } from "@/components/CostBreakdown";
import { JsonLd } from "@/components/JsonLd";
import { RankingGuide } from "@/components/RankingGuide";
import { VenueCard } from "@/components/VenueCard";
import { rankingGuide } from "@/lib/ranking";
import { cityMetadata } from "@/lib/seo";
import { costBreakdown, listCities, listStates, listVenues } from "@/lib/venues";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string; city: string }>;
}): Promise<Metadata> {
  const { state, city } = await params;
  const [cities, states] = await Promise.all([listCities(state), listStates()]);
  const match = cities.find((item) => item.citySlug === city);
  const stateMatch = states.find((item) => item.stateSlug === state);
  if (!match || !stateMatch) return {};
  return cityMetadata(state, city, match.city, stateMatch.stateCode);
}

export default async function CityPage({ params }: { params: Promise<{ state: string; city: string }> }) {
  const { state, city } = await params;
  const cities = await listCities(state);
  const match = cities.find((item) => item.citySlug === city);
  if (!match) notFound();
  const [venues, costs] = await Promise.all([
    listVenues({ state, city }),
    costBreakdown({ state, city }),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `Wedding venues in ${match.city}, ${match.state}`,
        }}
      />
      <p className="text-xs uppercase tracking-[0.2em] text-ink-soft">City guide</p>
      <h1 className="serif mt-2 text-4xl sm:text-5xl">
        {rankingGuide(`/states/${state}/${city}`)?.h1 ?? `${match.city}, ${match.state}`}
      </h1>
      <p className="mt-3 max-w-2xl text-ink-soft">
        Local listings with starting prices, Saturday ranges, and guest capacity published up front.
      </p>
      <ContextLinks path={`/states/${state}/${city}`} />
      <RankingGuide path={`/states/${state}/${city}`} />
      <div className="mt-8">
        <CostBreakdown title={`${match.city} venue costs`} data={costs} />
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {venues.map((venue) => (
          <VenueCard key={venue.id} venue={venue} />
        ))}
      </div>
    </div>
  );
}
