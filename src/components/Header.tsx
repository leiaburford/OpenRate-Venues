import Link from "next/link";

const links = [
  { href: "/directory", label: "Directory" },
  { href: "/styles/barn-estate", label: "Styles" },
  { href: "/for-venues", label: "For Venues" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-alabaster/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Link href="/" className="group">
          <p className="serif text-xl tracking-tight text-ink sm:text-2xl">OpenRate Venues</p>
          <p className="text-[11px] uppercase tracking-[0.22em] text-ink-soft">Transparent pricing directory</p>
        </Link>
        <nav className="flex flex-wrap items-center gap-3 text-sm sm:gap-6">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-ink-soft transition hover:text-ink">
              {link.label}
            </Link>
          ))}
          <Link
            href="/directory"
            className="rounded-full bg-ink px-3 py-2 text-xs font-medium text-paper sm:px-4 sm:text-sm"
          >
            See prices
          </Link>
        </nav>
      </div>
    </header>
  );
}
