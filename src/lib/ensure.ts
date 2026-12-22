import { sql } from "./db";
import { loadVerifiedVenues, type VerifiedVenue } from "./verified";

let ready: Promise<void> | undefined;

export function ensureReady(): Promise<void> {
  ready ??= syncVerifiedListings().catch((error: unknown) => {
    ready = undefined;
    throw error;
  });
  return ready;
}

async function syncVerifiedListings(): Promise<void> {
  const sample = await sql<{ count: string }>(
    "select count(*)::text as count from venues where is_sample = true or id like 'sample-%'",
  );
  if (Number(sample[0]?.count ?? 0) > 0) {
    await sql(
      "delete from inquiries where venue_id in (select id from venues where is_sample = true or id like 'sample-%')",
    );
    await sql(
      "delete from checkout_sessions where venue_id in (select id from venues where is_sample = true or id like 'sample-%')",
    );
    await sql("delete from venues where is_sample = true or id like 'sample-%'");
  }

  const venues = await loadVerifiedVenues();
  for (const venue of venues) {
    await insertVerified(venue);
  }
}

async function insertVerified(venue: VerifiedVenue): Promise<void> {
  await sql(
    `insert into venues (
      id, slug, name, city, city_slug, state, state_code, state_slug, style, style_slug,
      tagline, description, starting_price, weekday_price, friday_price, saturday_price, sunday_price,
      saturday_peak_min, saturday_peak_max, saturday_offpeak_min, saturday_offpeak_max,
      min_guests, max_guests, included_hours, byo_alcohol, byo_catering, indoor, outdoor,
      featured, exclusive_city_sponsor, amenities, contact_email, contact_phone, website, pricing_basis, is_sample
    ) values (
      $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,
      $11,$12,$13,$14,$15,$16,$17,
      $18,$19,$20,$21,
      $22,$23,$24,$25,$26,$27,$28,
      $29,$30,$31,$32,$33,$34,$35,false
    ) on conflict (slug) do nothing`,
    [
      venue.id,
      venue.slug,
      venue.name,
      venue.city,
      venue.citySlug,
      venue.state,
      venue.stateCode,
      venue.stateSlug,
      venue.style,
      venue.styleSlug,
      venue.tagline,
      venue.description,
      venue.startingPrice,
      venue.weekdayPrice,
      venue.fridayPrice,
      venue.saturdayPrice,
      venue.sundayPrice,
      venue.saturdayPeakMin,
      venue.saturdayPeakMax,
      venue.saturdayOffpeakMin,
      venue.saturdayOffpeakMax,
      venue.minGuests,
      venue.maxGuests,
      venue.includedHours,
      venue.byoAlcohol,
      venue.byoCatering,
      venue.indoor,
      venue.outdoor,
      venue.featured || venue.exclusiveCitySponsor,
      venue.exclusiveCitySponsor,
      JSON.stringify(venue.amenities),
      venue.contactEmail,
      venue.contactPhone,
      venue.website,
      venue.pricingBasis,
    ],
  );
}
