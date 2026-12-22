import { readFile } from "node:fs/promises";
import { slugify } from "./format";
import { blankToNull, optionalBool, optionalNumber, parseCsv } from "./csv-parse";
import { STYLES } from "./types";
import { safeWebsite } from "./website";

export type VerifiedVenue = {
  id: string;
  slug: string;
  name: string;
  city: string;
  citySlug: string;
  state: string;
  stateCode: string;
  stateSlug: string;
  style: string;
  styleSlug: string;
  tagline: string;
  description: string;
  startingPrice: number | null;
  weekdayPrice: number | null;
  fridayPrice: number | null;
  saturdayPrice: number | null;
  sundayPrice: number | null;
  saturdayPeakMin: number | null;
  saturdayPeakMax: number | null;
  saturdayOffpeakMin: number | null;
  saturdayOffpeakMax: number | null;
  minGuests: number | null;
  maxGuests: number | null;
  includedHours: number | null;
  byoAlcohol: boolean | null;
  byoCatering: boolean | null;
  indoor: boolean | null;
  outdoor: boolean | null;
  featured: boolean;
  exclusiveCitySponsor: boolean;
  amenities: string[];
  contactEmail: string | null;
  contactPhone: string | null;
  website: string | null;
  pricingBasis: string | null;
};

export async function loadVerifiedVenues(): Promise<VerifiedVenue[]> {
  const text = await readFile("data/verified-listings.csv", "utf8");
  const rows = parseCsv(text);
  const header = rows[0].map((item) => item.toLowerCase());
  const idx = (name: string) => header.indexOf(name);
  return rows.slice(1).map((row) => {
    const get = (name: string) => (idx(name) >= 0 ? row[idx(name)] ?? "" : "");
    const styleSlug = get("style_slug");
    const style = STYLES.find((item) => item.slug === styleSlug);
    if (!style) throw new Error(`Unknown style ${styleSlug}`);
    const prices = [
      optionalNumber(get("weekday_price")),
      optionalNumber(get("friday_price")),
      optionalNumber(get("saturday_price")),
      optionalNumber(get("sunday_price")),
    ].filter((value): value is number => value != null);
    const slug = slugify(get("slug") || get("name"));
    return {
      id: `verified-${slug}`,
      slug,
      name: get("name"),
      city: get("city"),
      citySlug: slugify(get("city")),
      state: get("state"),
      stateCode: get("state_code").toUpperCase(),
      stateSlug: slugify(get("state")),
      style: style.name,
      styleSlug: style.slug,
      tagline: get("tagline") || get("name"),
      description: get("description") || get("name"),
      startingPrice: prices.length ? Math.min(...prices) : null,
      weekdayPrice: optionalNumber(get("weekday_price")),
      fridayPrice: optionalNumber(get("friday_price")),
      saturdayPrice: optionalNumber(get("saturday_price")),
      sundayPrice: optionalNumber(get("sunday_price")),
      saturdayPeakMin: optionalNumber(get("saturday_peak_min")),
      saturdayPeakMax: optionalNumber(get("saturday_peak_max")),
      saturdayOffpeakMin: optionalNumber(get("saturday_offpeak_min")),
      saturdayOffpeakMax: optionalNumber(get("saturday_offpeak_max")),
      minGuests: optionalNumber(get("min_guests")),
      maxGuests: optionalNumber(get("max_guests")),
      includedHours: optionalNumber(get("included_hours")),
      byoAlcohol: optionalBool(get("byo_alcohol")),
      byoCatering: optionalBool(get("byo_catering")),
      indoor: optionalBool(get("indoor")),
      outdoor: optionalBool(get("outdoor")),
      featured: optionalBool(get("featured")) === true,
      exclusiveCitySponsor: optionalBool(get("exclusive_city_sponsor")) === true,
      amenities: get("amenities")
        .split("|")
        .map((item) => item.trim())
        .filter(Boolean),
      contactEmail: blankToNull(get("contact_email")),
      contactPhone: blankToNull(get("contact_phone")),
      website: safeWebsite(blankToNull(get("website"))),
      pricingBasis: blankToNull(get("pricing_basis")),
    };
  });
}
