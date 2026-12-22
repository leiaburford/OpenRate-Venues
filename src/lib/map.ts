import type { Venue, VenueRow } from "./types";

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
    startingPrice: Number(row.starting_price),
    weekdayPrice: Number(row.weekday_price),
    fridayPrice: Number(row.friday_price),
    saturdayPrice: Number(row.saturday_price),
    sundayPrice: Number(row.sunday_price),
    saturdayPeakMin: Number(row.saturday_peak_min),
    saturdayPeakMax: Number(row.saturday_peak_max),
    saturdayOffpeakMin: Number(row.saturday_offpeak_min),
    saturdayOffpeakMax: Number(row.saturday_offpeak_max),
    minGuests: Number(row.min_guests),
    maxGuests: Number(row.max_guests),
    includedHours: Number(row.included_hours),
    byoAlcohol: Boolean(row.byo_alcohol),
    byoCatering: Boolean(row.byo_catering),
    indoor: Boolean(row.indoor),
    outdoor: Boolean(row.outdoor),
    featured: Boolean(row.featured),
    exclusiveCitySponsor: Boolean(row.exclusive_city_sponsor),
    amenities,
    contactEmail: row.contact_email,
    contactPhone: row.contact_phone,
    website: row.website,
    isSample: Boolean(row.is_sample),
  };
}
