export function money(value: number | null | undefined): string {
  if (value == null) return "Contact venue";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function guestLabel(min: number | null, max: number | null): string {
  if (min == null && max == null) return "Contact venue";
  if (min == null) return `Up to ${max}`;
  if (max == null) return `${min}+`;
  return `${min}–${max}`;
}

export function rangeLabel(min: number | null, max: number | null): string {
  if (min == null && max == null) return "Contact venue";
  if (min == null) return money(max);
  if (max == null || min === max) return money(min);
  return `${money(min)}–${money(max)}`;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function titleFromSlug(slug: string): string {
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function boolLabel(value: boolean, yes: string, no: string): string {
  return value ? yes : no;
}
