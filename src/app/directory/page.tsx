import { ContextLinks } from "@/components/ContextLinks";
import { DirectoryFilters } from "@/components/DirectoryFilters";
import { VenueCard } from "@/components/VenueCard";
import { parseFilters } from "@/lib/filters";
import { listCities, listStates, listVenues } from "@/lib/venues";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Venue directory",
  description: "Filter wedding and event venues by state, city, style, budget, guest count, and BYO policy.",
  alternates: { canonical: "/directory" },
};

export default async function DirectoryPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const filters = parseFilters(params);
  const [venues, states, cities] = await Promise.all([listVenues(filters), listStates(), listCities(filters.state)]);
  const read = (key: string) => {
    const value = params[key];
    return Array.isArray(value) ? value[0] : value;
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="text-xs uppercase tracking-[0.2em] text-ink-soft">Directory</p>
      <h1 className="serif mt-2 text-4xl sm:text-5xl">Compare published venue rates</h1>
      <p className="mt-3 max-w-2xl text-ink-soft">
        Filter by state, city, style, starting budget, guest capacity, and BYO-friendly policies.
      </p>
      <ContextLinks path="/directory" />
      <div className="mt-8">
        <DirectoryFilters
          states={states.map((state) => ({ value: state.stateSlug, label: state.state }))}
          cities={cities.map((city) => ({ value: city.citySlug, label: `${city.city}, ${city.state}` }))}
          defaults={{
            q: read("q"),
            state: read("state"),
            city: read("city"),
            style: read("style"),
            maxBudget: read("maxBudget"),
            guests: read("guests"),
            byo: read("byo") === "1",
          }}
        />
      </div>
      <p className="mt-8 text-sm text-ink-soft">{venues.length} venues match these filters.</p>
      <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {venues.map((venue) => (
          <VenueCard key={venue.id} venue={venue} />
        ))}
      </div>
    </div>
  );
}
