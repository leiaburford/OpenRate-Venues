import type { Metadata } from "next";

const BRAND_SUFFIX = " | OpenRate Venues";

type PageMeta = {
  title: string;
  description: string;
};

const PAGE_META: Record<string, PageMeta> = {
  "/states/texas": {
    title: "Wedding Venues in Texas with Prices | OpenRate Venues",
    description:
      "Browse wedding venues in Texas with prices, including Austin and Dallas. Compare costs, guest capacity, and policies, then request availability online.",
  },
  "/styles/barn-estate": {
    title: "Barn & Estate Wedding Venue Prices | OpenRate Venues",
    description:
      "Compare barn and estate wedding venue prices across cities like Chicago and Austin, with guest capacity details. Explore listings and request availability.",
  },
  "/states/illinois/chicago": {
    title: "Wedding Venue Cost in Chicago, IL | OpenRate Venues",
    description:
      "Compare wedding venue costs in Chicago, IL, with published prices, guest capacity, and venue policies. Explore your options and request availability.",
  },
  "/states/colorado": {
    title: "Wedding Venue Cost in Colorado | OpenRate Venues",
    description:
      "See what a wedding venue costs in Colorado, including Denver and nearby destinations. Compare venue prices and capacity, then request availability online.",
  },
  "/venues/cool-springs-house-brentwood": {
    title: "Cool Springs House: Event Rentals, Brentwood, TN",
    description:
      "Explore Cool Springs House for event rentals in Brentwood, TN. See seasonal rental fees, venue policies, and details, then request availability online.",
  },
  "/states/arizona": {
    title: "Venue Pricing in Arizona | OpenRate Venues",
    description:
      "Compare venue pricing in Arizona for weddings and private events in Phoenix and beyond. See guest capacity and request availability from local venues.",
  },
  "/states/arizona/phoenix": {
    title: "Venue Prices in Phoenix, AZ | OpenRate Venues",
    description:
      "Compare venue prices in Phoenix, AZ for weddings and private events, including starting rates and capacity. Explore venues and request availability online.",
  },
  "/states/florida": {
    title: "Wedding Venue Cost in Florida | OpenRate Venues",
    description:
      "Compare wedding venue costs in Florida, including cities like Tampa and St. Petersburg. See prices and guest capacity, and request availability online.",
  },
  "/states/tennessee": {
    title: "Wedding Venue Cost in Tennessee | OpenRate Venues",
    description:
      "Compare wedding venue costs in Tennessee, from Brentwood to other cities across the state. Review prices and capacity, and request availability online.",
  },
  "/venues/sunken-gardens-st-petersburg": {
    title: "Sunken Gardens Wedding Venue, St. Petersburg, FL",
    description:
      "Plan a Sunken Gardens wedding at this historic garden venue in St. Petersburg, FL. Compare wedding packages and guest capacity, then request availability.",
  },
  "/states/tennessee/brentwood": {
    title: "Event Space in Brentwood, TN | OpenRate Venues",
    description:
      "Find event space in Brentwood, TN for weddings and private gatherings. Compare venue prices, guest capacity, and policies, then request availability.",
  },
  "/venues/tampa-greenhouses-at-fallen-oak-farms": {
    title: "Tampa GreenHouses at Fallen Oak Farms | OpenRate Venues",
    description:
      "Explore Tampa GreenHouses at Fallen Oak Farms, a greenhouse wedding venue near Tampa in Valrico, FL. Compare packages and request availability online.",
  },
  "/venues/the-addison-grove-austin": {
    title: "The Addison Grove Austin Wedding Venue | OpenRate Venues",
    description:
      "Explore The Addison Grove Austin, a wedding venue in Austin, TX. Compare seasonal rental prices and venue details, then request availability online.",
  },
  "/venues/the-island-house-johns-island": {
    title: "The Island House Charleston: Johns Island, SC",
    description:
      "Explore The Island House near Charleston, a waterfront wedding venue on Johns Island, SC. Compare seasonal prices and request availability online.",
  },
  "/states/texas/fredericksburg": {
    title: "Venues in Fredericksburg, TX | OpenRate Venues",
    description:
      "Explore venues in Fredericksburg, TX for weddings and private events. Compare published prices, guest capacity, and policies, then request availability.",
  },
  "/states/colorado/brighton": {
    title: "Event Venue in Brighton, CO | OpenRate Venues",
    description:
      "Looking for an event venue in Brighton, CO? Compare wedding and event venue prices, guest capacity, and policies. Request availability from local venues.",
  },
  "/states/georgia/savannah": {
    title: "Venue Pricing in Savannah, GA | OpenRate Venues",
    description:
      "Compare venue pricing in Savannah, GA for weddings and private events. Review starting rates, guest capacity, and policies, then request availability.",
  },
  "/venues/ravenswood-event-center-chicago": {
    title: "Ravenswood Event Center Wedding Cost, Chicago",
    description:
      "See Ravenswood Event Center wedding costs for this Chicago, IL venue. Review seasonal pricing and space details, then request availability online.",
  },
  "/venues/rose-hall-event-center-dallas-ga": {
    title: "Rose Hall Event Center in Dallas, GA | OpenRate Venues",
    description:
      "Explore Rose Hall Event Center, a wedding venue in Dallas, GA with all-inclusive packages. Review published prices and request availability online.",
  },
  "/venues/waltann-lane-events-phoenix": {
    title: "Waltann Lane Events in Phoenix, AZ | OpenRate Venues",
    description:
      "Explore Waltann Lane Events, a wedding venue in Phoenix, AZ for up to 134 guests. Review published rental prices and request availability online.",
  },
  "/venues/ashley-river-hall-charleston": {
    title: "Ashley River Hall Wedding Venue, Charleston, SC",
    description:
      "Explore Ashley River Hall, a waterfront wedding venue in Charleston, SC with an indoor chapel and patio. Compare prices and request availability online.",
  },
  "/venues/chicago-theater-works": {
    title: "Chicago Theater Works Wedding Venue | OpenRate Venues",
    description:
      "Plan a Chicago Theater Works wedding at this event venue in Lake View, Chicago, IL. Review seasonal rental prices and request availability online.",
  },
  "/venues/chateaux-at-fox-meadows-broomfield": {
    title: "The Chateaux at Fox Meadows in Broomfield, CO",
    description:
      "Explore The Chateaux at Fox Meadows, a wedding venue in Broomfield, CO for 1 to 300 guests. Compare seasonal prices and request availability online.",
  },
  "/venues/the-venue-at-birchwood-spring-hill": {
    title: "The Venue at Birchwood in Spring Hill, TN | OpenRate Venues",
    description:
      "Explore The Venue at Birchwood in Spring Hill, TN, a chapel and reception barn for weddings. Review rental prices and request availability online.",
  },
  "/states/georgia": {
    title: "Venue Prices for Weddings in Georgia | OpenRate Venues",
    description:
      "Compare venue prices for weddings and private events in Georgia, including Savannah and nearby cities. See capacity and request availability online.",
  },
  "/states/texas/boerne": {
    title: "Wedding Venue Prices in Boerne, TX | OpenRate Venues",
    description:
      "Compare wedding venue prices in Boerne, TX for weddings and private events. Review guest capacity and venue policies, then request availability online.",
  },
  "/states/texas/dale": {
    title: "Venue Pricing in Dale, TX | OpenRate Venues",
    description:
      "Compare venue pricing in Dale, TX for weddings and private events. See published rates, guest capacity, and policies, then request availability online.",
  },
  "/styles/modern-loft": {
    title: "Modern Loft Wedding Venue Prices | OpenRate Venues",
    description:
      "Compare modern loft wedding venue prices, including starting rates, Saturday ranges, and guest capacity. Explore listings and request availability online.",
  },
  "/styles/waterfront": {
    title: "Waterfront Wedding Venue Cost | OpenRate Venues",
    description:
      "Compare waterfront wedding venue costs, including starting rates, Saturday ranges, and guest capacity. Explore listings and request availability online.",
  },
  "/venues/bella-sera-event-center-brighton": {
    title: "Bella Sera Event Center in Brighton, CO | OpenRate Venues",
    description:
      "Explore Bella Sera Event Center, an all-inclusive wedding venue in Brighton, CO. Review published package pricing and request availability online.",
  },
  "/venues/camino-real-ranch-dale": {
    title: "Camino Real Ranch in Dale, TX | OpenRate Venues",
    description:
      "Explore Camino Real Ranch, a wedding ranch in Dale, TX near Austin. Review rental prices by day of the week and request availability for your event.",
  },
  "/venues/greenhouse-loft-chicago": {
    title: "Greenhouse Loft Chicago Wedding Venue | OpenRate Venues",
    description:
      "Explore Greenhouse Loft Chicago, a loft wedding venue with an outdoor garden in Chicago, IL. Compare prices and guest capacity, then request availability.",
  },
  "/venues/lm-studio-chicago": {
    title: "LM Studio Chicago: Event Venue Prices | OpenRate Venues",
    description:
      "Explore LM Studio Chicago, an event venue on South Michigan Avenue in Chicago, IL. Review rental prices and venue policies, then request availability.",
  },
  "/venues/red-gate-farms-savannah": {
    title: "Red Gate Farms in Savannah, GA | OpenRate Venues",
    description:
      "Explore Red Gate Farms, a wedding venue in Savannah, GA with barn and reception spaces for up to 250 guests. Compare prices and request availability.",
  },
  "/venues/the-barn-at-crescent-lake-odessa": {
    title: "The Barn at Crescent Lake in Odessa, FL | OpenRate Venues",
    description:
      "Explore The Barn at Crescent Lake, a lakefront wedding venue in Odessa, FL near Tampa. Review all-inclusive packages and request availability online.",
  },
};

const STYLE_PHRASES: Record<string, string> = {
  "barn-estate": "Barn & Estate Wedding Venue Prices",
  "modern-loft": "Modern Loft Wedding Venue Prices",
  waterfront: "Waterfront Wedding Venue Cost",
};

const VENUE_TYPES: Record<string, string> = {
  "barn-estate": "barn and estate venue",
  "modern-loft": "loft venue",
  "garden-vineyard": "garden venue",
  "historic-ballroom": "ballroom venue",
  "hotel-resort": "hotel venue",
  waterfront: "waterfront venue",
};

export function pageMetadata(path: string, fallback: PageMeta): Metadata {
  const override = PAGE_META[path];
  const title = fitTitle(override?.title ?? fallback.title);
  const description = fitDescription(override?.description ?? fallback.description);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
  };
}

export function stateMetadata(stateSlug: string, stateName: string, mainCity: string): Metadata {
  return pageMetadata(`/states/${stateSlug}`, {
    title: `Wedding Venue Cost in ${stateName}${BRAND_SUFFIX}`,
    description: `Compare wedding venue costs in ${stateName}, including ${mainCity}. See venue prices, guest capacity, and policies, then request availability online.`,
  });
}

export function cityMetadata(stateSlug: string, citySlug: string, city: string, stateCode: string): Metadata {
  return pageMetadata(`/states/${stateSlug}/${citySlug}`, {
    title: `Wedding Venue Prices in ${city}, ${stateCode}${BRAND_SUFFIX}`,
    description: `Compare wedding venue prices in ${city}, ${stateCode} for weddings and private events. Review guest capacity and policies, then request availability online.`,
  });
}

export function styleMetadata(styleSlug: string, styleName: string, mainCity: string): Metadata {
  const phrase = STYLE_PHRASES[styleSlug] ?? `${styleName} Wedding Venue Prices`;
  const cityClause = mainCity ? ` in cities such as ${mainCity}` : "";
  return pageMetadata(`/styles/${styleSlug}`, {
    title: `${phrase}${BRAND_SUFFIX}`,
    description: `Compare ${phrase.toLowerCase()}${cityClause}, with guest capacity and venue details. Explore listings and request availability online.`,
  });
}

export function venueMetadata(venue: {
  slug: string;
  name: string;
  city: string;
  stateCode: string;
  styleSlug: string;
  style: string;
}): Metadata {
  const venueType = VENUE_TYPES[venue.styleSlug] ?? `${venue.style.toLowerCase()} venue`;
  return pageMetadata(`/venues/${venue.slug}`, {
    title: fitVenueTitle(venue.name, venue.city, venue.stateCode),
    description: `Explore ${venue.name}, a ${venueType} in ${venue.city}, ${venue.stateCode}. Compare published prices, guest capacity, and policies, then request availability online.`,
  });
}

export function mainCityName(cities: { city: string; count: number }[]): string {
  return [...cities].sort((a, b) => b.count - a.count || a.city.localeCompare(b.city))[0]?.city ?? "";
}

function fitVenueTitle(name: string, city: string, stateCode: string): string {
  const full = `${name} in ${city}, ${stateCode}${BRAND_SUFFIX}`;
  if (full.length <= 60) return full;
  const withoutBrand = `${name} in ${city}, ${stateCode}`;
  if (withoutBrand.length <= 60) return withoutBrand;
  const nameCity = `${name}, ${city}`;
  if (nameCity.length <= 60) return nameCity;
  return name;
}

function fitTitle(title: string): string {
  if (title.length <= 60) return title;
  if (title.endsWith(BRAND_SUFFIX)) {
    const withoutBrand = title.slice(0, -BRAND_SUFFIX.length);
    if (withoutBrand.length <= 60) return withoutBrand;
  }
  return title;
}

function fitDescription(description: string): string {
  if (description.length <= 155) return description;
  const parts = description.split(/(?<=\.)\s+/);
  let next = description;
  while (next.length > 155 && parts.length > 1) {
    parts.pop();
    next = parts.join(" ");
  }
  if (next.length <= 155) return next;
  const words = next.split(" ");
  while (words.length > 1 && words.join(" ").length > 155) words.pop();
  return words.join(" ");
}
