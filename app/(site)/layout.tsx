import Link from "next/link";
import Image from "next/image";
import SiteFooter from "./_components/SiteFooter";
import SiteNav from "./_components/SiteNav";

// The narrow centred column shared by every page, under a header that stays at the
// top while the page scrolls, the content blurred behind it. The column is
// `relative` so the handbook can hang its contents in the left margin on wide
// screens.
export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      {/* Full width so the blur covers the whole window, its contents lined up
          with the column below. 72px tall: the handbook's sticky contents sit
          under it (HandbookPage). */}
      <header className="sticky top-0 z-40 w-full border-b border-zinc-900 bg-black/70 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-4 px-6 py-3 sm:px-16">
          <Link href="/" aria-label="Go to home" className="shrink-0">
            <Image
              src="/assets/logo.png"
              alt="Vibely logo"
              width={48}
              height={48}
              className="rounded-xl"
              priority
            />
          </Link>
          <SiteNav />
        </div>
      </header>
      <main className="relative flex min-w-0 flex-1 w-full max-w-3xl flex-col items-center gap-6 pt-10 pb-16 px-6 sm:px-16 bg-white dark:bg-black sm:items-start">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
