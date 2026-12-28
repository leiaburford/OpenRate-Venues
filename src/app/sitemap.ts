import { siteUrl } from "@/lib/site";
import { STYLES } from "@/lib/types";
import { listCities, listStates, listVenues } from "@/lib/venues";

export const dynamic = "force-dynamic";

export default async function sitemap() {
  const [venues, states, cities, base] = await Promise.all([listVenues(), listStates(), listCities(), siteUrl()]);
  return [
    { url: `${base}/`, changeFrequency: "daily" as const, priority: 1 },
    { url: `${base}/directory`, changeFrequency: "daily" as const, priority: 0.9 },
    { url: `${base}/about`, changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${base}/for-venues`, changeFrequency: "weekly" as const, priority: 0.6 },
    ...states.map((state) => ({ url: `${base}/states/${state.stateSlug}`, changeFrequency: "weekly" as const, priority: 0.7 })),
    ...cities.map((city) => ({
      url: `${base}/states/${city.stateSlug}/${city.citySlug}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...STYLES.map((style) => ({ url: `${base}/styles/${style.slug}`, changeFrequency: "weekly" as const, priority: 0.6 })),
    ...venues.map((venue) => ({ url: `${base}/venues/${venue.slug}`, changeFrequency: "weekly" as const, priority: 0.8 })),
  ];
}
