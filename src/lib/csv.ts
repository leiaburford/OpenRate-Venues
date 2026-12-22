import { slugify } from "./format";
import { STYLES } from "./types";
import { upsertVenueFromImport } from "./venues";

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"';
        i += 1;
      } else if (ch === '"') {
        quoted = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      quoted = true;
    } else if (ch === ",") {
      row.push(cell.trim());
      cell = "";
    } else if (ch === "\n") {
      row.push(cell.trim());
      if (row.some((value) => value !== "")) rows.push(row);
      row = [];
      cell = "";
    } else if (ch !== "\r") {
      cell += ch;
    }
  }
  row.push(cell.trim());
  if (row.some((value) => value !== "")) rows.push(row);
  return rows;
}

function truthy(value: string): boolean {
  return ["1", "true", "yes", "y"].includes(value.toLowerCase());
}

export async function importVenuesCsv(text: string): Promise<{ imported: number; errors: string[] }> {
  const rows = parseCsv(text);
  if (rows.length < 2) return { imported: 0, errors: ["CSV needs a header row and at least one venue."] };
  const header = rows[0].map((h) => h.toLowerCase());
  const idx = (name: string) => header.indexOf(name);
  const required = ["name", "city", "state", "state_code", "style_slug", "saturday_price"];
  const missing = required.filter((name) => idx(name) < 0);
  if (missing.length) return { imported: 0, errors: [`Missing columns: ${missing.join(", ")}`] };

  const errors: string[] = [];
  let imported = 0;
  for (const [line, row] of rows.slice(1).entries()) {
    try {
      const get = (name: string) => row[idx(name)] ?? "";
      const styleSlug = get("style_slug");
      const style = STYLES.find((item) => item.slug === styleSlug);
      if (!style) throw new Error(`Unknown style_slug ${styleSlug}`);
      const name = get("name");
      const city = get("city");
      const state = get("state");
      const saturday = Number(get("saturday_price"));
      if (!name || !city || !state || !Number.isFinite(saturday)) throw new Error("Invalid required fields");
      const weekday = Number(get("weekday_price") || Math.round(saturday * 0.55));
      const friday = Number(get("friday_price") || Math.round(saturday * 0.78));
      const sunday = Number(get("sunday_price") || Math.round(saturday * 0.72));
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
        tagline: get("tagline") || `${name} in ${city}`,
        description: get("description") || `${name} is listed on OpenRate Venues with published starting prices.`,
        startingPrice: Math.min(weekday, friday, saturday, sunday),
        weekdayPrice: weekday,
        fridayPrice: friday,
        saturdayPrice: saturday,
        sundayPrice: sunday,
        saturdayPeakMin: Number(get("saturday_peak_min") || saturday),
        saturdayPeakMax: Number(get("saturday_peak_max") || Math.round(saturday * 1.25)),
        saturdayOffpeakMin: Number(get("saturday_offpeak_min") || friday),
        saturdayOffpeakMax: Number(get("saturday_offpeak_max") || saturday),
        minGuests: Number(get("min_guests") || 20),
        maxGuests: Number(get("max_guests") || 150),
        includedHours: Number(get("included_hours") || 8),
        byoAlcohol: truthy(get("byo_alcohol")),
        byoCatering: truthy(get("byo_catering")),
        indoor: get("indoor") === "" ? true : truthy(get("indoor")),
        outdoor: truthy(get("outdoor")),
        featured: truthy(get("featured")),
        exclusiveCitySponsor: truthy(get("exclusive_city_sponsor")),
        amenities: (get("amenities") || "Tables and chairs").split("|").map((item) => item.trim()).filter(Boolean),
        contactEmail: get("contact_email") || "listings@openratevenues.com",
        contactPhone: get("contact_phone") || "(555) 0100-0000",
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
