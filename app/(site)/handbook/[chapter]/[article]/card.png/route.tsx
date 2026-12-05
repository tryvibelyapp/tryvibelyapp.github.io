import { getChapters, loadArticle } from "@/lib/handbook";
import { firstPicture, renderCard } from "@/lib/social";

// /handbook/<chapter>/<page>/card.png: the page's link preview, made at build time.
// A route rather than Next's opengraph-image file, whose output has no .png
// extension, so GitHub Pages wouldn't serve it as an image.
export const dynamic = "force-static";
export { generateStaticParams } from "../page";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ chapter: string; article: string }> },
) {
  const { chapter, article } = await params;
  const { meta } = await loadArticle(chapter, article);
  const chapterTitle = (await getChapters()).find((c) => c.slug === chapter)?.title ?? "Handbook";
  return renderCard({
    section: "Vibely Handbook",
    kicker: chapterTitle,
    title: meta.title,
    picture: await firstPicture(`content/handbook/${chapter}/${article}.mdx`),
  });
}
