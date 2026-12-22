import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <h1 className="serif text-4xl">Listing not found</h1>
      <p className="mt-3 text-ink-soft">That venue, city, or style is not in the directory.</p>
      <Link href="/directory" className="mt-6 inline-block rounded-full bg-ink px-4 py-2 text-sm text-paper">
        Back to directory
      </Link>
    </div>
  );
}
