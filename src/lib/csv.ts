import { slugify } from "./format";
import { blankToNull, optionalBool, optionalNumber, parseCsv } from "./csv-parse";
import { STYLES } from "./types";
import { upsertVenueFromImport } from "./venues";
import { safeWebsite } from "./website";

export async function importVenuesCsv(text: string): Promise<{ imported: number; errors: string[] }> {
  const rows = parseCsv(text);
  if (rows.length < 2) return { imported: 0, errors: ["CSV needs a header row and at least one venue."] };
  const header = rows[0].map((h) => h.toLowerCase());
  const idx = (name: string) => header.indexOf(name);
  const required = ["name", "city", "state", "state_code", "style_slug"];
  const missing = required.filter((name) => idx(name) < 0);
  if (missing.length) return { imported: 0, errors: [`Missing columns: ${missing.join(", ")}`] };

  const errors: string[] = [];
  let imported = 0;
  for (const [line, row] of rows.slice(1).entries()) {
    try {
      const get = (name: string) => (idx(name) >= 0 ? row[idx(name)] ?? "" : "");
      const styleSlug = get("style_slug");
      const style = STYLES.find((item) => item.slug === styleSlug);
      if (!style) throw new Error(`Unknown style_slug ${styleSlug}`);
      const name = get("name");
      const city = get("city");
      const state = get("state");
      if (!name || !city || !state) throw new Error("Invalid required fields");
      const weekday = optionalNumber(get("weekday_price"));
      const friday = optionalNumber(get("friday_price"));
      const saturday = optionalNumber(get("saturday_price"));
      const sunday = optionalNumber(get("sunday_price"));
      const prices = [weekday, friday, saturday, sunday].filter((value): value is number => value != null);
      await upsertVenueFromImport({
        slug: slugify(get("slug") || name),
        name,
        city,
        citySlug: slugify(city),
        state,
        stateCode: get("state_code").toUpperCase(),
        stateSlug: slugify(state),
        style: style.name,
        styleSlug: style.slug,
        tagline: get("tagline") || name,
        description: get("description") || name,
        startingPrice: prices.length ? Math.min(...prices) : null,
        weekdayPrice: weekday,
        fridayPrice: friday,
        saturdayPrice: saturday,
        sundayPrice: sunday,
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
      });
      imported += 1;
    } catch (error) {
      errors.push(`Row ${line + 2}: ${error instanceof Error ? error.message : "Could not import"}`);
    }
  }
  return { imported, errors };
}

export function toCsv(rows: Record<string, string | number | boolean | null>[]): string {
  if (rows.length === 0) return "";
  const headers = Object.keys(rows[0]);
  const escape = (value: string | number | boolean | null) => {
    let text = value == null ? "" : String(value);
    if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
    return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  return [headers.join(","), ...rows.map((row) => headers.map((header) => escape(row[header])).join(","))].join("\n");
}
