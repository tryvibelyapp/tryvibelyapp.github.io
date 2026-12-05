import type { Metadata } from "next";
import MovedTo, { movedMetadata } from "../../_components/MovedTo";
import { getArticles, loadArticle } from "@/lib/articles";

// An article's old address, from before the blog moved to /blog (December 2026):
// send it to the same post there.
type Params = { slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  return (await getArticles()).map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  return movedMetadata(`/blog/${slug}`);
}

export default async function OldArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const { meta } = await loadArticle(slug);
  return <MovedTo to={`/blog/${slug}`} name={`“${meta.title}”`} />;
}
