"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { HandbookChapter } from "@/lib/handbook";

// The handbook's table of contents. A chapter folds open to list its articles;
// the one holding the current page starts open. At phone width the whole list
// sits behind a Contents button.
//
// Opening another page keeps the list as it was: the chapters left open and how
// far it's scrolled (its scroll box is the wide-screen column in HandbookPage) are
// kept for the browser tab and put back before the new page paints, so picking a
// page low in a long chapter doesn't jump the list back to the top.
const memoryKey = "handbook-sidebar";

type Memory = { open: string[]; scrollTop: number };

function readMemory(): Memory | null {
  try {
    const saved = sessionStorage.getItem(memoryKey);
    return saved ? (JSON.parse(saved) as Memory) : null;
  } catch {
    return null;
  }
}

function writeMemory(memory: Memory) {
  try {
    sessionStorage.setItem(memoryKey, JSON.stringify(memory));
  } catch {
    // Private browsing can refuse storage; the list then simply starts fresh.
  }
}
export default function Sidebar({
  introduction,
  chapters,
  currentHref,
}: {
  introduction: { href: string; title: string };
  chapters: HandbookChapter[];
  currentHref: string;
}) {
  const [isOpenOnPhone, setOpenOnPhone] = useState(false);
  const [openChapters, setOpenChapters] = useState<Set<string>>(
    () =>
      new Set(
        chapters
          .filter((c) => c.articles.some((a) => a.href === currentHref))
          .map((c) => c.slug),
      ),
  );

  const navRef = useRef<HTMLElement>(null);
  const restoredScroll = useRef<number | null>(null);
  // True while the remembered chapters are still to be laid out: the scroll waits for them.
  const awaitingChapters = useRef(false);
  const scrollBox = () => navRef.current?.parentElement ?? null;

  // Before the first paint: the chapters that were open on the last page, plus this
  // page's own, and where the list was scrolled.
  useLayoutEffect(() => {
    const memory = readMemory();
    if (!memory) return;
    restoredScroll.current = memory.scrollTop;
    const missing = memory.open.filter((slug) => !openChapters.has(slug));
    if (missing.length > 0) {
      awaitingChapters.current = true;
      setOpenChapters((open) => new Set([...open, ...missing]));
    }
    // Only on the first render: later changes are the reader's own.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Once those chapters are laid out, scroll back to where the list was.
  useLayoutEffect(() => {
    if (awaitingChapters.current) {
      awaitingChapters.current = false;
      return;
    }
    const box = scrollBox();
    const top = restoredScroll.current;
    if (box && top !== null) {
      restoredScroll.current = null;
      box.scrollTop = top;
    }
  }, [openChapters]);

  // A page opened while the list stays mounted still opens its chapter.
  useEffect(() => {
    const chapter = chapters.find((c) => c.articles.some((a) => a.href === currentHref));
    if (chapter) setOpenChapters((open) => (open.has(chapter.slug) ? open : new Set([...open, chapter.slug])));
  }, [currentHref, chapters]);

  // Remember the open chapters and the scroll whenever either changes.
  useEffect(() => {
    const box = scrollBox();
    const save = () => {
      // Not while the remembered scroll is still to be put back: it would be lost.
      if (restoredScroll.current !== null) return;
      writeMemory({ open: [...openChapters], scrollTop: box?.scrollTop ?? 0 });
    };
    save();
    box?.addEventListener("scroll", save, { passive: true });
    return () => box?.removeEventListener("scroll", save);
  }, [openChapters]);

  function toggle(slug: string) {
    setOpenChapters((open) => {
      const next = new Set(open);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  }

  return (
    <nav ref={navRef} aria-label="Handbook contents" className="text-sm">
      <button
        type="button"
        onClick={() => setOpenOnPhone((open) => !open)}
        aria-expanded={isOpenOnPhone}
        className="flex w-full items-center justify-between rounded-xl border border-zinc-800 px-4 py-3 font-medium xl:hidden"
      >
        Contents
        <Chevron isOpen={isOpenOnPhone} />
      </button>
      <ul className={`${isOpenOnPhone ? "mt-3 block" : "hidden"} space-y-1 xl:mt-0 xl:block`}>
        <li>
          <PageLink
            href={introduction.href}
            title={introduction.title}
            isCurrent={introduction.href === currentHref}
          />
        </li>
        {chapters.map((chapter) => {
          const isOpen = openChapters.has(chapter.slug);
          return (
            <li key={chapter.slug}>
              <button
                type="button"
                onClick={() => toggle(chapter.slug)}
                aria-expanded={isOpen}
                className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-zinc-400 hover:text-zinc-50"
              >
                <Chevron isOpen={isOpen} />
                {chapter.title}
              </button>
              {isOpen && (
                <ul className="ml-6 space-y-1">
                  {chapter.articles.map((article) => (
                    <li key={article.href}>
                      <PageLink
                        href={article.href}
                        title={article.title}
                        isCurrent={article.href === currentHref}
                      />
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function PageLink({
  href,
  title,
  isCurrent,
}: {
  href: string;
  title: string;
  isCurrent: boolean;
}) {
  return (
    // Next.js would scroll the new page into view, which also scrolls this list back
    // to its top; the link sends the page to its top itself and leaves the list be.
    <Link
      href={href}
      scroll={false}
      onClick={() => window.scrollTo({ top: 0 })}
      aria-current={isCurrent ? "page" : undefined}
      className={`block rounded-lg px-2 py-1.5 ${
        isCurrent ? "font-semibold text-zinc-50" : "text-zinc-400 hover:text-zinc-50"
      }`}
    >
      {title}
    </Link>
  );
}

function Chevron({ isOpen }: { isOpen: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className={`h-3 w-3 shrink-0 transition-transform ${isOpen ? "rotate-90" : ""}`}
    >
      <path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
