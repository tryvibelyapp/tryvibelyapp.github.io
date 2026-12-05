"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// The sections in the header, to the right of the logo. The one you're in is
// white; the others are grey until hovered.
const sections = [
  { href: "/templates", title: "Templates" },
  { href: "/handbook", title: "Handbook" },
  { href: "/support", title: "Support" },
  { href: "/blog", title: "Blog" },
];

export default function SiteNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Site" className="flex items-center gap-3.5 text-sm font-medium sm:gap-7 sm:text-base">
      {sections.map(({ href, title }) => {
        const isCurrent = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            aria-current={isCurrent ? "page" : undefined}
            className={isCurrent ? "text-zinc-50" : "text-zinc-400 hover:text-zinc-50"}
          >
            {title}
          </Link>
        );
      })}
    </nav>
  );
}
