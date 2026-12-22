import { money } from "@/lib/format";
import type { CostBreakdown as Breakdown } from "@/lib/types";

export function CostBreakdown({ title, data }: { title: string; data: Breakdown }) {
  if (data.count === 0) {
    return <p className="text-sm text-ink-soft">No published rates in this view yet.</p>;
  }
  return (
    <section className="rounded-3xl border border-line bg-paper p-6">
      <p className="text-xs uppercase tracking-[0.2em] text-ink-soft">Local average venue cost</p>
      <h2 className="serif mt-2 text-3xl">{title}</h2>
      <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <dt className="text-sm text-ink-soft">Average starting price</dt>
          <dd className="serif text-2xl">{money(data.avgStarting)}</dd>
        </div>
        <div>
          <dt className="text-sm text-ink-soft">Average Saturday</dt>
          <dd className="serif text-2xl">{money(data.avgSaturday)}</dd>
        </div>
        <div>
          <dt className="text-sm text-ink-soft">Saturday peak band</dt>
          <dd className="serif text-2xl">
            {money(data.avgPeakMin)}–{money(data.avgPeakMax)}
          </dd>
        </div>
        <div>
          <dt className="text-sm text-ink-soft">Starting range</dt>
          <dd className="serif text-2xl">
            {money(data.minStarting)}–{money(data.maxStarting)}
          </dd>
        </div>
      </dl>
      <p className="mt-4 text-sm text-ink-soft">{data.count} published sample listings in this view.</p>
    </section>
  );
}
