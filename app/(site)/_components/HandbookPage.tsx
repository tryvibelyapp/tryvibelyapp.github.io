import Link from "next/link";
import type { ReactNode } from "react";
import { getChapters, getReadingOrder, introductionHref } from "@/lib/handbook";
import { appVersion } from "@/content/handbook/chapters";
import { BreadcrumbJsonLd } from "@/lib/social";
import HandbookSearch from "./HandbookSearch";
import ShareButton from "./ShareButton";
import Sidebar from "./Sidebar";
import StillHaveQuestions from "./StillHaveQuestions";

// One handbook page inside the site's column: the article with its breadcrumb,
// Share, Previous/Next and the questions card, and the contents beside it.
export default async function HandbookPage({
  href,
  title,
  children,
}: {
  href: string;
  title: string;
  children: ReactNode;
}) {
  const chapters = await getChapters();
  const pages = await getReadingOrder();
  const index = pages.findIndex((p) => p.href === href);
  const page = pages[index];
  const previous = index > 0 ? pages[index - 1] : undefined;
  const next = index < pages.length - 1 ? pages[index + 1] : undefined;
  const chapter = chapters.find((c) => c.slug === page?.chapter?.slug);

  return (
    <div className="relative flex w-full flex-col gap-8">
      <BreadcrumbJsonLd
        items={[
          { name: "Vibely", href: "/" },
          { name: "Handbook", href: introductionHref },
          ...(chapter ? [{ name: chapter.title, href: chapter.articles[0].href }] : []),
          { name: title, href },
        ]}
      />
      {/* Phones to laptops: a Contents button above the article. Wide screens:
          the full contents in the left margin, beside the site's column. */}
      <aside className="xl:absolute xl:inset-y-0 xl:right-full xl:mr-12 xl:w-56">
        {/* Its own scroll on wide screens: as tall as the window at most, so a long
            chapter (Clips has 31 pages) scrolls here when the pointer is over it,
            and the page scrolls everywhere else. It never hands the scroll on to
            the page at its ends. */}
        <div className="xl:sticky xl:top-12 xl:max-h-[calc(100vh-6rem)] xl:overflow-y-auto xl:overscroll-contain xl:[scrollbar-width:thin]">
          <HandbookSearch>
            <Sidebar
              introduction={{ href: introductionHref, title: pages[0].title }}
              chapters={chapters}
              currentHref={href}
            />
          </HandbookSearch>
          <p className="mt-6 hidden px-2 text-xs text-zinc-500 xl:block">
            Written for Vibely {appVersion}
          </p>
        </div>
      </aside>

      <article className="w-full min-w-0">
        <div className="flex items-center justify-between gap-4">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-zinc-400">
            <Link href="/" className="hover:text-zinc-50">
              Vibely
            </Link>
            <span aria-hidden>›</span>
            <Link href={introductionHref} className="hover:text-zinc-50">
              Handbook
            </Link>
            {chapter && (
              <>
                <span aria-hidden>›</span>
                <Link href={chapter.articles[0].href} className="hover:text-zinc-50">
                  {chapter.title}
                </Link>
              </>
            )}
          </nav>
          <ShareButton title={title} />
        </div>

        {/* What search indexes: the title and the text, with the chapter shown
            above each result. */}
        <div data-pagefind-body data-pagefind-meta={`chapter:${chapter?.title ?? "Handbook"}`}>
          <h1 className="mt-4 text-3xl font-semibold leading-10 tracking-tight text-zinc-50">
            {title}
          </h1>

          {children}
        </div>

        <div className="mt-12 flex items-center justify-between gap-4 text-sm font-medium">
          {previous ? (
            <Link
              href={previous.href}
              className="rounded-full bg-zinc-900 px-4 py-2 text-zinc-200 hover:bg-zinc-800"
            >
              ‹ Previous
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              href={next.href}
              className="rounded-full bg-zinc-900 px-4 py-2 text-zinc-200 hover:bg-zinc-800"
            >
              Next ›
            </Link>
          )}
        </div>

        <StillHaveQuestions />

        <p className="mt-6 text-xs text-zinc-500 xl:hidden">Written for Vibely {appVersion}</p>
      </article>
    </div>
  );
}
