import { STYLES } from "@/lib/types";

type Option = { value: string; label: string };

export function DirectoryFilters({
  action = "/directory",
  states,
  cities,
  defaults,
}: {
  action?: string;
  states: Option[];
  cities: Option[];
  defaults: {
    q?: string;
    state?: string;
    city?: string;
    style?: string;
    maxBudget?: string;
    guests?: string;
    byo?: boolean;
  };
}) {
  return (
    <form action={action} method="get" className="rounded-3xl border border-line bg-paper p-5 shadow-[0_12px_40px_rgba(43,40,36,0.05)]">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <label className="text-sm">
          <span className="mb-1 block text-ink-soft">City or state</span>
          <input
            name="q"
            defaultValue={defaults.q}
            placeholder="Napa, Austin, waterfront…"
            className="w-full rounded-2xl border border-line bg-alabaster px-3 py-2 outline-none focus:border-champagne"
          />
        </label>
        <label className="text-sm">
          <span className="mb-1 block text-ink-soft">State</span>
          <select name="state" defaultValue={defaults.state ?? ""} className="w-full rounded-2xl border border-line bg-alabaster px-3 py-2">
            <option value="">All states</option>
            {states.map((state) => (
              <option key={state.value} value={state.value}>
                {state.label}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          <span className="mb-1 block text-ink-soft">City</span>
          <select name="city" defaultValue={defaults.city ?? ""} className="w-full rounded-2xl border border-line bg-alabaster px-3 py-2">
            <option value="">All cities</option>
            {cities.map((city) => (
              <option key={city.value} value={city.value}>
                {city.label}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          <span className="mb-1 block text-ink-soft">Venue style</span>
          <select name="style" defaultValue={defaults.style ?? ""} className="w-full rounded-2xl border border-line bg-alabaster px-3 py-2">
            <option value="">All styles</option>
            {STYLES.map((style) => (
              <option key={style.slug} value={style.slug}>
                {style.name}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          <span className="mb-1 block text-ink-soft">
            Max starting budget: {!defaults.maxBudget || defaults.maxBudget === "20000" ? "Any" : `$${defaults.maxBudget}`}
          </span>
          <input
            type="range"
            name="maxBudget"
            min={2000}
            max={20000}
            step={500}
            defaultValue={defaults.maxBudget || 20000}
            className="w-full accent-sage-deep"
          />
        </label>
        <label className="text-sm">
          <span className="mb-1 block text-ink-soft">
            Guest count: {!defaults.guests || defaults.guests === "20" ? "Any" : defaults.guests}
          </span>
          <input
            type="range"
            name="guests"
            min={20}
            max={280}
            step={10}
            defaultValue={defaults.guests || 20}
            className="w-full accent-champagne-deep"
          />
        </label>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-2 text-sm text-ink-soft">
          <input type="checkbox" name="byo" value="1" defaultChecked={defaults.byo} className="accent-sage-deep" />
          BYO-friendly only
        </label>
        <button type="submit" className="rounded-full bg-ink px-5 py-2 text-sm text-paper">
          Filter venues
        </button>
      </div>
    </form>
  );
}
