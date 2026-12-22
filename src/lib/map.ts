import type { Venue, VenueRow } from "./types";
import { safeWebsite } from "./website";

function num(value: number | null | undefined): number | null {
  if (value == null || value === ("" as unknown)) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function flag(value: boolean | null | undefined): boolean | null {
  if (value == null) return null;
  return Boolean(value);
}

export function mapVenue(row: VenueRow): Venue {
  let amenities: string[] = [];
  try {
    const parsed = JSON.parse(row.amenities) as unknown;
    if (Array.isArray(parsed)) amenities = parsed.map(String);
  } catch {
    amenities = [];
  }
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    city: row.city,
    citySlug: row.city_slug,
    state: row.state,
    stateCode: row.state_code,
    stateSlug: row.state_slug,
    style: row.style,
    styleSlug: row.style_slug,
    tagline: row.tagline,
    description: row.description,
    startingPrice: num(row.starting_price),
    weekdayPrice: num(row.weekday_price),
    fridayPrice: num(row.friday_price),
    saturdayPrice: num(row.saturday_price),
    sundayPrice: num(row.sunday_price),
    saturdayPeakMin: num(row.saturday_peak_min),
    saturdayPeakMax: num(row.saturday_peak_max),
    saturdayOffpeakMin: num(row.saturday_offpeak_min),
    saturdayOffpeakMax: num(row.saturday_offpeak_max),
    minGuests: num(row.min_guests),
    maxGuests: num(row.max_guests),
    includedHours: num(row.included_hours),
    byoAlcohol: flag(row.byo_alcohol),
    byoCatering: flag(row.byo_catering),
    indoor: flag(row.indoor),
    outdoor: flag(row.outdoor),
    featured: Boolean(row.featured),
    exclusiveCitySponsor: Boolean(row.exclusive_city_sponsor),
    amenities,
    contactEmail: row.contact_email,
    contactPhone: row.contact_phone,
    website: safeWebsite(row.website),
    pricingBasis: row.pricing_basis,
    isSample: Boolean(row.is_sample),
  };
}
