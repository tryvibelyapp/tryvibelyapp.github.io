import { kindTitles, loadArticle } from "@/lib/articles";
import { renderCard } from "@/lib/social";

// /articles/<slug>/card.png: the article's link preview, made at build time from
// its cover.
export const dynamic = "force-static";
export { generateStaticParams } from "../page";

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { meta } = await loadArticle(slug);
  return renderCard({
    section: meta.kind === "news" ? "Vibely News" : "Vibely Tutorials",
    kicker: kindTitles[meta.kind],
    title: meta.title,
    picture: meta.cover,
  });
}
