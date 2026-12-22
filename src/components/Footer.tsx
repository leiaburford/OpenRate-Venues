import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-ivory">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3 sm:px-6">
        <div>
          <p className="serif text-2xl">OpenRate Venues</p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-ink-soft">
            A faceless directory of wedding and private-event venues with starting prices, Saturday peak ranges,
            guest capacity, and BYO policies published up front.
          </p>
        </div>
        <div className="text-sm text-ink-soft">
          <p className="mb-3 text-xs uppercase tracking-[0.2em] text-ink">Explore</p>
          <div className="flex flex-col gap-2">
            <Link href="/directory">Full directory</Link>
            <Link href="/styles/garden-vineyard">Garden & Vineyard</Link>
            <Link href="/styles/waterfront">Waterfront</Link>
            <Link href="/for-venues">Claim & upgrade</Link>
          </div>
        </div>
        <div className="text-sm text-ink-soft">
          <p className="mb-3 text-xs uppercase tracking-[0.2em] text-ink">Notes</p>
          <p className="leading-6">
            Listings marked Sample are demonstration records with realistic published rates. Placeholder domain:
            openratevenues.com.
          </p>
          <p className="mt-4">
            <Link href="/admin" className="underline decoration-champagne underline-offset-4">
              Admin
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
