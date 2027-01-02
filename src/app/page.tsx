import Link from "next/link";
import { ContextLinks } from "@/components/ContextLinks";
import { DirectoryFilters } from "@/components/DirectoryFilters";
import { JsonLd } from "@/components/JsonLd";
import { VenueCard } from "@/components/VenueCard";
import { STYLES } from "@/lib/types";
import { costBreakdown, getFeaturedVenues, listCities, listStates, listVenues } from "@/lib/venues";
import { money } from "@/lib/format";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [featuredRows, venues, states, cities, costs] = await Promise.all([
    getFeaturedVenues(6),
    listVenues(),
    listStates(),
    listCities(),
    costBreakdown(),
  ]);
  const featured = featuredRows.length ? featuredRows : venues.slice(0, 6);
  const base = await siteUrl();

  return (
    <div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": base ? `${base}/#organization` : "#organization",
              name: "OpenRate Venues",
              url: base || undefined,
              description:
                "Independent wedding-venue pricing directory with starting prices, Saturday ranges, guest capacity, and BYO policies published up front.",
              logo: {
                "@type": "ImageObject",
                url: base ? `${base}/icon-512.png` : "/icon-512.png",
                width: 512,
                height: 512,
              },
            },
            {
              "@type": "WebSite",
              "@id": base ? `${base}/#website` : "#website",
              name: "OpenRate Venues",
              url: base || undefined,
              description: "Transparent-pricing wedding and event venue directory.",
              publisher: { "@id": base ? `${base}/#organization` : "#organization" },
            },
          ],
        }}
      />
      <section className="mx-auto max-w-6xl px-4 pb-10 pt-12 sm:px-6 sm:pt-16">
        <p className="text-xs uppercase tracking-[0.24em] text-champagne-deep">Wedding & private event venues</p>
        <h1 className="serif mt-4 max-w-3xl text-4xl leading-tight sm:text-6xl">
          See the real starting price before anyone asks you to book a sales call.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-ink-soft">
          OpenRate Venues publishes Saturday peak and off-peak ranges, guest capacity, and BYO catering or bar
          policies on every listing. No hidden pricing PDFs.
        </p>
        <ContextLinks path="/" />
        <div className="mt-8">
          <DirectoryFilters
            states={states.map((state) => ({ value: state.stateSlug, label: `${state.state} (${state.count})` }))}
            cities={cities.map((city) => ({ value: city.citySlug, label: `${city.city}, ${city.state}` }))}
            defaults={{}}
          />
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {STYLES.map((style) => (
            <Link
              key={style.slug}
              href={`/styles/${style.slug}`}
              className="rounded-full border border-line bg-paper px-4 py-2 text-sm text-ink-soft hover:border-champagne"
            >
              {style.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-ivory">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-3 sm:px-6">
          {[
            ["Starting prices on the card", "Weekday through Sunday rates sit on every listing."],
            ["Saturday peak vs off-peak", "Seasonal Saturday ranges are published, not emailed later."],
            ["BYO policies up front", "Catering and bar rules are visible before a tour request."],
          ].map(([title, copy]) => (
            <div key={title}>
              <p className="serif text-2xl">{title}</p>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-ink-soft">{featuredRows.length ? "Featured venues" : "Venues to compare"}</p>
            <h2 className="serif mt-2 text-4xl">Published rates, ready to compare</h2>
          </div>
          <Link href="/directory" className="text-sm underline decoration-champagne underline-offset-4">
            Browse all {venues.length}
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featured.map((venue) => (
            <VenueCard key={venue.id} venue={venue} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
        <div className="rounded-3xl border border-line bg-paper p-6 sm:p-8">
          <p className="text-xs uppercase tracking-[0.2em] text-ink-soft">Directory snapshot</p>
          <h2 className="serif mt-2 text-3xl">
            {venues.length} venues · {states.length} states · average start {money(costs.avgStarting)}
          </h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {states.map((state) => (
              <Link
                key={state.stateSlug}
                href={`/states/${state.stateSlug}`}
                className="rounded-full bg-ivory px-3 py-1 text-sm text-ink-soft"
              >
                {state.state}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
