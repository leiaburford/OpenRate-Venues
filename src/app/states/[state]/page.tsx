import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContextLinks } from "@/components/ContextLinks";
import { CostBreakdown } from "@/components/CostBreakdown";
import { JsonLd } from "@/components/JsonLd";
import { RankingGuide } from "@/components/RankingGuide";
import { VenueCard } from "@/components/VenueCard";
import { rankingGuide } from "@/lib/ranking";
import { mainCityName, stateMetadata } from "@/lib/seo";
import { costBreakdown, listCities, listStates, listVenues } from "@/lib/venues";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ state: string }> }): Promise<Metadata> {
  const { state } = await params;
  const [states, cities] = await Promise.all([listStates(), listCities(state)]);
  const match = states.find((item) => item.stateSlug === state);
  if (!match) return {};
  return stateMetadata(match.stateSlug, match.state, mainCityName(cities));
}

export default async function StatePage({ params }: { params: Promise<{ state: string }> }) {
  const { state } = await params;
  const states = await listStates();
  const match = states.find((item) => item.stateSlug === state);
  if (!match) notFound();
  const [venues, cities, costs] = await Promise.all([
    listVenues({ state }),
    listCities(state),
    costBreakdown({ state }),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `Wedding venues in ${match.state}`,
          about: `Transparent venue pricing in ${match.state}`,
        }}
      />
      <p className="text-xs uppercase tracking-[0.2em] text-ink-soft">State guide</p>
      <h1 className="serif mt-2 text-4xl sm:text-5xl">
        {rankingGuide(`/states/${state}`)?.h1 ?? `Wedding venues in ${match.state}`}
      </h1>
      <p className="mt-3 max-w-2xl text-ink-soft">
        Published starting prices and Saturday ranges for venues across {match.state}.
      </p>
      <ContextLinks path={`/states/${state}`} />
      <RankingGuide path={`/states/${state}`} />
      <div className="mt-8">
        <CostBreakdown title={`${match.state} venue costs`} data={costs} />
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {cities.map((city) => (
          <Link key={city.citySlug} href={`/states/${state}/${city.citySlug}`} className="rounded-full bg-ivory px-3 py-1 text-sm">
            {city.city}
          </Link>
        ))}
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {venues.map((venue) => (
          <VenueCard key={venue.id} venue={venue} />
        ))}
      </div>
    </div>
  );
}
