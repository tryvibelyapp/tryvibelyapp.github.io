import Link from "next/link";
import Image from "next/image";
import SiteNav from "./_components/SiteNav";
import { appStoreURL } from "@/lib/app-store";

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
        <div className="w-full border-t border-zinc-200 dark:border-zinc-800" />
        {/* The app's icon, a line on what it's for and a link to the App Store; then
            the credit, and the legal pages on the right. One font and size for the
            bottom row. */}
        <footer className="flex w-full flex-col gap-8">
          <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
            <div className="flex flex-col items-center gap-4 sm:flex-row">
              <Image
                src="/assets/logo.png"
                alt="Vibely logo"
                width={48}
                height={48}
                className="rounded-xl"
              />
              <div>
                <p className="text-base font-semibold text-zinc-50">Your music deserves great visuals.</p>
                <p className="text-sm text-zinc-400">Vibely is on iPhone, iPad and Mac.</p>
              </div>
            </div>
            <a href={appStoreURL} target="_blank" rel="noopener noreferrer" className="shrink-0">
              <Image
                src="/assets/appstore.svg"
                alt="Download on the App Store"
                width={135}
                height={45}
              />
            </a>
          </div>
          <div className="flex flex-col-reverse items-center gap-3 text-sm text-zinc-400 sm:flex-row sm:justify-between">
            <p>Built with ❤️ by Aibek &copy; {new Date().getFullYear()}</p>
            <div className="flex gap-5">
              <Link href="/privacy" className="hover:text-zinc-50">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-zinc-50">
                Terms
              </Link>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
