import type { Metadata } from "next";
import Link from "next/link";

// A page's old address, sending visitors to the new one. GitHub Pages can't
// redirect, and Next's redirect() only works once JavaScript has run, so this is
// a plain page: a meta refresh moves on at once, the link is there if it doesn't,
// and search engines are told the new address and not to index this one.

export function movedMetadata(to: string): Metadata {
  return {
    title: { absolute: "Moved - Vibely" },
    alternates: { canonical: to },
    robots: { index: false, follow: true },
  };
}

export default function MovedTo({ to, name }: { to: string; name: string }) {
  return (
    <>
      {/* React puts this in the page's head. */}
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <p className="text-base leading-7 text-zinc-300">
        {name} has moved to{" "}
        <Link href={to} className="font-medium text-zinc-50 underline underline-offset-4">
          tryvibely.app{to}
        </Link>
        .
      </p>
    </>
  );
}
