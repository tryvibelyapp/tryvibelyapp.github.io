import Link from "next/link";
import { BreadcrumbJsonLd } from "@/lib/social";

// The line above a page's title saying where it sits: "Vibely › Handbook ›
// Effects". Every page but the home page has one. The trail runs from the site
// down to the page's section; a step that is this page itself, or has no page
// of its own (an article's kind), is plain text, the rest are links. The same
// trail, ending with the page, goes to Google as breadcrumb data.

type Step = { name: string; href?: string };

export default function Breadcrumbs({
  trail,
  page,
}: {
  trail: Step[];
  /** This page, for Google: its title and address. */
  page: { name: string; href: string };
}) {
  const linked = trail.filter((step): step is Required<Step> => step.href !== undefined);
  return (
    <>
      <BreadcrumbJsonLd items={[...linked, page]} />
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-zinc-400">
        {trail.map((step, index) => (
          <span key={step.name} className="flex items-center gap-1.5">
            {index > 0 && <span aria-hidden>›</span>}
            {step.href && step.href !== page.href ? (
              <Link href={step.href} className="hover:text-zinc-50">
                {step.name}
              </Link>
            ) : (
              <span aria-current={step.href === page.href ? "page" : undefined}>{step.name}</span>
            )}
          </span>
        ))}
      </nav>
    </>
  );
}
