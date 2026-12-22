import { notFound } from "next/navigation";
import { CostBreakdown } from "@/components/CostBreakdown";
import { JsonLd } from "@/components/JsonLd";
import { VenueCard } from "@/components/VenueCard";
import { STYLES } from "@/lib/types";
import { costBreakdown, listVenues } from "@/lib/venues";

export const dynamic = "force-dynamic";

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
      <h1 className="serif mt-2 text-4xl sm:text-5xl">{match.name} venues</h1>
      <p className="mt-3 max-w-2xl text-ink-soft">
        Compare published starting prices and Saturday peak ranges for {match.name.toLowerCase()} listings.
      </p>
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
