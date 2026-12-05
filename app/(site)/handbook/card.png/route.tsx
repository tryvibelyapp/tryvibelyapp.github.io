import { firstPicture, renderCard } from "@/lib/social";

// /handbook/card.png: the handbook's link preview, made at build time.
export const dynamic = "force-static";

export async function GET() {
  return renderCard({
    section: "Vibely Handbook",
    kicker: "Every part of the app, explained",
    title: "Vibely Handbook",
    picture: await firstPicture("content/handbook/introduction.mdx"),
  });
}
