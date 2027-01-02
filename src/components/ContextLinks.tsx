import Link from "next/link";
import { contextLinks } from "@/lib/ranking";

export function ContextLinks({ path }: { path: string }) {
  const links = contextLinks(path);
  if (!links.length) return null;

  return (
    <p className="mt-6 max-w-3xl text-sm leading-7 text-ink-soft">
      Related pricing pages:{" "}
      {links.map((link, index) => (
        <span key={link.href}>
          {index > 0 ? (index === links.length - 1 ? " and " : ", ") : null}
          <Link href={link.href} className="underline decoration-champagne underline-offset-4">
            {link.anchor}
          </Link>
        </span>
      ))}
      .
    </p>
  );
}
