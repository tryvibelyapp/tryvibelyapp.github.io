import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import { ImageResponse } from "next/og";

// What a handbook page or an article shows when its link is shared (iMessage,
// WhatsApp, X, Discord...) and to search engines: its own title, description and
// address, and a card made for it when the site is built (`card.png/route.tsx`
// next to the page): the page's title, its chapter and its first screenshot.

export const cardSize = { width: 1200, height: 630 };

// The card made for the page at `pagePath`.
export function cardFor(pagePath: string, title: string) {
  return { url: `${pagePath}/card.png`, ...cardSize, alt: title };
}

export const siteBanner = {
  url: "/assets/banner.jpg",
  width: 1800,
  height: 1200,
  alt: "Vibely - Make your music visible",
};

// A page's `openGraph` and `twitter` replace the root layout's whole (the home
// page's title, address and banner), so every page sets its own, image included:
// its card, or the site banner for a page without one.
export function pageMetadata({
  title,
  description,
  path: pagePath,
  type = "article",
  image,
}: {
  title: string;
  description: string;
  path: string;
  type?: "article" | "website";
  /** The page's card (`cardFor`), or for a list the site banner. */
  image: { url: string; width: number; height: number; alt: string };
}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: pagePath },
    openGraph: {
      type,
      url: pagePath,
      title,
      description,
      siteName: "Vibely - Music Visualizer",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}

// The first picture an MDX page shows, read from its source: a Screenshot's or a
// Device's `src`, or a BeforeAfter's `after` (its `before` is the plain clip).
export async function firstPicture(mdxFile: string): Promise<string | undefined> {
  const source = await readFile(path.join(process.cwd(), mdxFile), "utf8");
  return source.match(/\b(?:src|after|cover)[=:]\s*"(\/[^"]+\.png)"/)?.[1];
}

// A PNG from public/ as a data URL, with its size from the file's header.
async function png(publicPath: string) {
  const file = await readFile(path.join(process.cwd(), "public", publicPath));
  return {
    src: `data:image/png;base64,${file.toString("base64")}`,
    width: file.readUInt32BE(16),
    height: file.readUInt32BE(20),
  };
}

// The card: dark like the site, the title on the left and the phone screenshot on
// the right. Geist is the font `next/og` ships with.
export async function renderCard({
  section,
  kicker,
  title,
  picture,
}: {
  /** "Vibely Handbook" or "Vibely Tutorials". */
  section: string;
  /** The chapter, or the kind of article. */
  kicker: string;
  title: string;
  picture?: string;
}): Promise<ImageResponse> {
  const logo = await png("/assets/logo.png");
  const shot = picture ? await png(picture) : undefined;
  const shotHeight = 560;
  const shotWidth = shot ? Math.round((shotHeight * shot.width) / shot.height) : 0;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#09090b",
          color: "#fafafa",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1, paddingRight: 48 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
            <img src={logo.src} width={64} height={64} style={{ borderRadius: 16 }} />
            <div style={{ fontSize: 30, color: "#a1a1aa" }}>{section}</div>
          </div>
          <div style={{ marginTop: 64, fontSize: 32, color: "#71717a" }}>{kicker}</div>
          <div
            style={{
              marginTop: 12,
              fontSize: title.length > 40 ? 60 : 76,
              lineHeight: 1.1,
              letterSpacing: -1.5,
            }}
          >
            {title}
          </div>
          <div style={{ marginTop: "auto", fontSize: 28, color: "#71717a" }}>tryvibely.app</div>
        </div>
        {shot && (
          // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
          <img
            src={shot.src}
            width={shotWidth}
            height={shotHeight}
            style={{
              alignSelf: "center",
              marginTop: -36,
              marginBottom: -36,
              borderRadius: 28,
              border: "2px solid #27272a",
            }}
          />
        )}
      </div>
    ),
    cardSize,
  );
}

// Breadcrumb data for Google, which can show "Vibely › Handbook › Effects" under
// a result instead of the address. Items run from the site down to the page; one
// that repeats the page's own address (a chapter's first page) is left out.
export function BreadcrumbJsonLd({ items }: { items: { name: string; href: string }[] }) {
  const unique = items.filter(
    (item, index) => items.findIndex((other) => other.href === item.href) === index,
  );
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: unique.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `https://tryvibely.app${item.href}`,
    })),
  };
  return (
    <script
      type="application/ld+json"
      // Escaped so no title can close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
