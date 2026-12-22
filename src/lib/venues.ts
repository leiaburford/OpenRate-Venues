import { ensureReady } from "./ensure";
import { mapVenue } from "./map";
import { sql } from "./db";
import type { CostBreakdown, DirectoryFilters, Venue, VenueRow } from "./types";

const SELECT = "select * from venues";

export async function listVenues(filters: DirectoryFilters = {}): Promise<Venue[]> {
  await ensureReady();
  const clauses: string[] = [];
  const params: unknown[] = [];

  if (filters.q) {
    params.push(`%${filters.q.toLowerCase()}%`);
    clauses.push(
      `(lower(name) like $${params.length} or lower(city) like $${params.length} or lower(state) like $${params.length} or lower(style) like $${params.length})`,
    );
  }
  if (filters.state) {
    params.push(filters.state);
    clauses.push(`state_slug = $${params.length}`);
  }
  if (filters.city) {
    params.push(filters.city);
    clauses.push(`city_slug = $${params.length}`);
  }
  if (filters.style) {
    params.push(filters.style);
    clauses.push(`style_slug = $${params.length}`);
  }
  if (filters.maxBudget && filters.maxBudget > 0) {
    params.push(filters.maxBudget);
    clauses.push(`starting_price <= $${params.length}`);
  }
  if (filters.guests && filters.guests > 0) {
    params.push(filters.guests);
    clauses.push(
      `(max_guests is null or max_guests >= $${params.length}) and (min_guests is null or min_guests <= $${params.length})`,
    );
  }
  if (filters.byo) {
    clauses.push(`(byo_alcohol = true or byo_catering = true)`);
  }

  const where = clauses.length ? ` where ${clauses.join(" and ")}` : "";
  const rows = await sql<VenueRow>(
    `${SELECT}${where} order by exclusive_city_sponsor desc, featured desc, starting_price asc nulls last`,
    params,
  );
  return rows.map(mapVenue);
}

export async function getVenueBySlug(slug: string): Promise<Venue | null> {
  await ensureReady();
  const rows = await sql<VenueRow>(`${SELECT} where slug = $1 limit 1`, [slug]);
  return rows[0] ? mapVenue(rows[0]) : null;
}

export async function getFeaturedVenues(limit = 6): Promise<Venue[]> {
  await ensureReady();
  const rows = await sql<VenueRow>(
    `${SELECT} where featured = true or exclusive_city_sponsor = true
     order by exclusive_city_sponsor desc, featured desc, saturday_price asc
     limit $1`,
    [limit],
  );
  return rows.map(mapVenue);
}

export async function listStates(): Promise<{ state: string; stateSlug: string; stateCode: string; count: number }[]> {
  await ensureReady();
  return sql(
    `select state, state_slug as "stateSlug", state_code as "stateCode", count(*)::int as count
     from venues group by state, state_slug, state_code order by state`,
  );
}

export async function listCities(stateSlug?: string): Promise<{ city: string; citySlug: string; state: string; stateSlug: string; count: number }[]> {
  await ensureReady();
  if (stateSlug) {
    return sql(
      `select city, city_slug as "citySlug", state, state_slug as "stateSlug", count(*)::int as count
       from venues where state_slug = $1
       group by city, city_slug, state, state_slug order by city`,
      [stateSlug],
    );
  }
  return sql(
    `select city, city_slug as "citySlug", state, state_slug as "stateSlug", count(*)::int as count
     from venues group by city, city_slug, state, state_slug order by state, city`,
  );
}

export async function costBreakdown(filters: DirectoryFilters = {}): Promise<CostBreakdown> {
  const venues = await listVenues(filters);
  if (venues.length === 0) {
    return { count: 0, avgStarting: 0, avgSaturday: 0, avgPeakMin: 0, avgPeakMax: 0, minStarting: 0, maxStarting: 0 };
  }
  const values = (pick: (v: Venue) => number | null) =>
    venues.map(pick).filter((value): value is number => value != null);
  const avg = (items: number[]) => (items.length ? Math.round(items.reduce((acc, value) => acc + value, 0) / items.length) : 0);
  const starting = values((v) => v.startingPrice);
  return {
    count: venues.length,
    avgStarting: avg(starting),
    avgSaturday: avg(values((v) => v.saturdayPrice)),
    avgPeakMin: avg(values((v) => v.saturdayPeakMin)),
    avgPeakMax: avg(values((v) => v.saturdayPeakMax)),
    minStarting: starting.length ? Math.min(...starting) : 0,
    maxStarting: starting.length ? Math.max(...starting) : 0,
  };
}

export async function updateVenueFlags(
  slug: string,
  flags: { featured?: boolean; exclusiveCitySponsor?: boolean },
): Promise<void> {
  await ensureReady();
  const current = await getVenueBySlug(slug);
  if (!current) throw new Error("Venue not found");
  const featured = flags.featured ?? current.featured;
  const exclusive = flags.exclusiveCitySponsor ?? current.exclusiveCitySponsor;
  await sql(
    `update venues set featured = $2, exclusive_city_sponsor = $3, updated_at = now() where slug = $1`,
    [slug, featured || exclusive, exclusive],
  );
}

export async function upsertVenueFromImport(input: {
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
}): Promise<void> {
  await ensureReady();
  const id = `import-${input.slug}`;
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
    )
    on conflict (slug) do update set
      name = excluded.name,
      city = excluded.city,
      city_slug = excluded.city_slug,
      state = excluded.state,
      state_code = excluded.state_code,
      state_slug = excluded.state_slug,
      style = excluded.style,
      style_slug = excluded.style_slug,
      tagline = excluded.tagline,
      description = excluded.description,
      starting_price = excluded.starting_price,
      weekday_price = excluded.weekday_price,
      friday_price = excluded.friday_price,
      saturday_price = excluded.saturday_price,
      sunday_price = excluded.sunday_price,
      saturday_peak_min = excluded.saturday_peak_min,
      saturday_peak_max = excluded.saturday_peak_max,
      saturday_offpeak_min = excluded.saturday_offpeak_min,
      saturday_offpeak_max = excluded.saturday_offpeak_max,
      min_guests = excluded.min_guests,
      max_guests = excluded.max_guests,
      included_hours = excluded.included_hours,
      byo_alcohol = excluded.byo_alcohol,
      byo_catering = excluded.byo_catering,
      indoor = excluded.indoor,
      outdoor = excluded.outdoor,
      featured = excluded.featured,
      exclusive_city_sponsor = excluded.exclusive_city_sponsor,
      amenities = excluded.amenities,
      contact_email = excluded.contact_email,
      contact_phone = excluded.contact_phone,
      website = excluded.website,
      pricing_basis = excluded.pricing_basis,
      updated_at = now()`,
    [
      id,
      input.slug,
      input.name,
      input.city,
      input.citySlug,
      input.state,
      input.stateCode,
      input.stateSlug,
      input.style,
      input.styleSlug,
      input.tagline,
      input.description,
      input.startingPrice,
      input.weekdayPrice,
      input.fridayPrice,
      input.saturdayPrice,
      input.sundayPrice,
      input.saturdayPeakMin,
      input.saturdayPeakMax,
      input.saturdayOffpeakMin,
      input.saturdayOffpeakMax,
      input.minGuests,
      input.maxGuests,
      input.includedHours,
      input.byoAlcohol,
      input.byoCatering,
      input.indoor,
      input.outdoor,
      input.featured || input.exclusiveCitySponsor,
      input.exclusiveCitySponsor,
      JSON.stringify(input.amenities),
      input.contactEmail,
      input.contactPhone,
      input.website,
      input.pricingBasis,
    ],
  );
}
