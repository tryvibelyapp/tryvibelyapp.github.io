import Image from "next/image";
import Link from "next/link";
import { appStoreURL } from "@/lib/app-store";

// The footer on every page, modelled on Procreate's: a full-width dark band with
// the app's name and line on top, then under a thin rule the credit on the left
// and the social and legal links on the right. The site's own pages are in the
// header. Its contents line up with the site's column.

type FooterLink = { title: string; href: string };

// Vibely's accounts, all @tryvibelyapp, and the Discord.
const follow: FooterLink[] = [
  { title: "Instagram", href: "https://www.instagram.com/tryvibelyapp" },
  { title: "TikTok", href: "https://tiktok.com/@TryVibelyApp" },
  { title: "YouTube", href: "https://www.youtube.com/@tryvibelyapp" },
  { title: "X (formerly Twitter)", href: "https://x.com/tryvibelyapp" },
  { title: "Discord", href: "https://discord.gg/zE3A44DEK8" },
];

const legal: FooterLink[] = [
  { title: "Privacy Policy", href: "/privacy" },
  { title: "Terms & Conditions", href: "/terms" },
];

function FooterLinkItem({ title, href }: FooterLink) {
  const className = "text-zinc-400 hover:text-zinc-50";
  return href.startsWith("/") ? (
    <Link href={href} className={className}>
      {title}
    </Link>
  ) : (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {title}
    </a>
  );
}

function LinkList({ links, label }: { links: FooterLink[]; label?: string }) {
  return (
    <ul aria-label={label} className="flex flex-col gap-2.5">
      {links.map((link) => (
        <li key={link.title}>
          <FooterLinkItem {...link} />
        </li>
      ))}
    </ul>
  );
}

export default function SiteFooter() {
  return (
    <footer className="w-full border-t border-zinc-900 bg-zinc-950 text-sm">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-12 px-6 py-14 sm:px-16">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Image src="/assets/logo.png" alt="" width={48} height={48} className="rounded-xl" />
            <div>
              <p className="text-lg font-semibold text-zinc-50">Vibely - Music Visualizer</p>
              <p className="text-base text-zinc-400">Your music deserves great visuals.</p>
            </div>
          </div>
          <a href={appStoreURL} target="_blank" rel="noopener noreferrer" className="self-start sm:self-auto">
            <Image src="/assets/appstore.svg" alt="Download on the App Store" width={135} height={45} />
          </a>
        </div>

        {/* Under the rule: the credit on the left; on the right, like Procreate's,
            the accounts and the legal pages with no headings. */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-zinc-800 pt-8 sm:grid-cols-4">
          <div className="col-span-2 flex flex-col gap-1">
            <p className="text-zinc-50">
              Made by{" "}
              <a
                href="https://x.com/heyaibek"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-zinc-300"
              >
                @heyaibek
              </a>
              , solo-dev.
            </p>
            <p className="text-zinc-500">
              Copyright &copy; {new Date().getFullYear()}. Vibely is on iPhone, iPad and Mac.
            </p>
          </div>
          <LinkList links={follow} label="Follow Vibely" />
          <LinkList links={legal} label="Legal" />
        </div>
      </div>
    </footer>
  );
}
