import type { DirectoryFilters } from "./types";

export function parseFilters(params: Record<string, string | string[] | undefined>): DirectoryFilters {
  const read = (key: string) => {
    const value = params[key];
    return Array.isArray(value) ? value[0] : value;
  };
  const maxBudget = Number(read("maxBudget") || 0);
  const guests = Number(read("guests") || 0);
  return {
    q: read("q") || undefined,
    state: read("state") || undefined,
    city: read("city") || undefined,
    style: read("style") || undefined,
    maxBudget: maxBudget > 0 && maxBudget < 20000 ? maxBudget : undefined,
    guests: guests > 20 ? guests : undefined,
    byo: read("byo") === "1",
  };
}
