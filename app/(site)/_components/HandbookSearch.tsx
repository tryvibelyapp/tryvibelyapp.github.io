"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";

// Search over the handbook and the articles, run in the browser by Pagefind. The
// index is built from the finished pages after `next build` (`yarn build` runs it)
// into out/pagefind/, so it only exists on a built site, never under `yarn dev`.
// What's indexed is marked in the pages with data-pagefind-body.
//
// While there's a query, the results take the place of the contents (`children`),
// which stay mounted underneath so they keep their open chapters and scroll.

type PagefindResult = {
  url: string;
  excerpt: string;
  meta: { title?: string; chapter?: string };
};

type Pagefind = {
  init: () => Promise<void>;
  debouncedSearch: (
    query: string,
    options?: object,
    timeout?: number,
  ) => Promise<{ results: { data: () => Promise<PagefindResult> }[] } | null>;
};

type Status = "idle" | "searching" | "done" | "unavailable";

const maxResults = 8;
const pagefindUrl = "/pagefind/pagefind.js";

let pagefindPromise: Promise<Pagefind | null> | null = null;

// Loaded on first use, once per tab: the script and its index aren't part of the
// page, so a reader who never searches never downloads them.
function loadPagefind(): Promise<Pagefind | null> {
  pagefindPromise ??= import(/* webpackIgnore: true */ /* turbopackIgnore: true */ pagefindUrl)
    .then(async (pagefind: Pagefind) => {
      await pagefind.init();
      return pagefind;
    })
    .catch(() => {
      // A slow or dropped connection: try again on the next search.
      pagefindPromise = null;
      return null;
    });
  return pagefindPromise;
}

// Pagefind lists the exported files ("/handbook/effects/glow.html"); the site's
// links have no .html, and GitHub Pages serves them that way.
function pageHref(url: string): string {
  return url.replace(/\.html$/, "").replace(/\/index$/, "") || "/";
}

export default function HandbookSearch({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [results, setResults] = useState<PagefindResult[]>([]);
  const trimmed = query.trim();

  useEffect(() => {
    if (!trimmed) return;
    let isCurrent = true;
    (async () => {
      const pagefind = await loadPagefind();
      if (!isCurrent) return;
      if (!pagefind) {
        setStatus("unavailable");
        return;
      }
      const search = await pagefind.debouncedSearch(trimmed, {}, 200);
      // null: a newer query took its place while it waited.
      if (!search || !isCurrent) return;
      const data = await Promise.all(search.results.slice(0, maxResults).map((r) => r.data()));
      if (!isCurrent) return;
      setResults(data);
      setStatus("done");
    })();
    return () => {
      isCurrent = false;
    };
  }, [trimmed]);

  const clear = () => {
    setQuery("");
    setResults([]);
    setStatus("idle");
  };

  return (
    <div className="text-sm">
      <div role="search" className="relative">
        <SearchIcon />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setStatus("searching");
          }}
          onFocus={() => void loadPagefind()}
          onKeyDown={(e) => {
            if (e.key === "Escape") clear();
          }}
          placeholder="Search the handbook"
          aria-label="Search the handbook"
          className="w-full rounded-xl border border-zinc-800 bg-zinc-950 py-2.5 pr-3 pl-9 text-zinc-50 placeholder:text-zinc-500 focus:border-zinc-600 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
      </div>

      {trimmed && (
        <div className="mt-3" aria-live="polite">
          {status === "unavailable" ? (
            // Also what `yarn dev` shows, since the index only exists on a built site.
            <p className="px-2 text-zinc-500">Search can&apos;t load right now. Try again in a moment.</p>
          ) : status === "done" && results.length === 0 ? (
            <p className="px-2 text-zinc-500">Nothing found for &ldquo;{trimmed}&rdquo;.</p>
          ) : (
            <ul className="space-y-1">
              {results.map((result) => (
                <li key={result.url}>
                  <Link
                    href={pageHref(result.url)}
                    onClick={clear}
                    className="block rounded-lg px-2 py-2 hover:bg-zinc-900"
                  >
                    {result.meta.chapter && (
                      <span className="block text-xs text-zinc-500">{result.meta.chapter}</span>
                    )}
                    <span className="block font-medium text-zinc-50">{result.meta.title}</span>
                    <span
                      className="mt-0.5 block text-xs leading-5 text-zinc-400 [&_mark]:bg-transparent [&_mark]:font-semibold [&_mark]:text-zinc-50"
                      // Pagefind's excerpt: the page's own text, escaped, with the
                      // matched words in <mark>.
                      dangerouslySetInnerHTML={{ __html: result.excerpt }}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <div className={trimmed ? "hidden" : "mt-3"}>{children}</div>
    </div>
  );
}

function SearchIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500"
    >
      <circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
