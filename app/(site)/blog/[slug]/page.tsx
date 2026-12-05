import type { Metadata } from "next";
import ShareButton from "../../_components/ShareButton";
import StillHaveQuestions from "../../_components/StillHaveQuestions";
import { formatDate, getArticles, kindTitles, loadArticle } from "@/lib/articles";
import { cardFor, pageMetadata } from "@/lib/social";
import Breadcrumbs from "../../_components/Breadcrumbs";

type Params = { slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  return (await getArticles()).map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { meta } = await loadArticle(slug);
  const path = `/blog/${slug}`;
  return pageMetadata({
    title: meta.title,
    description: meta.description,
    path,
    image: cardFor(path, meta.title),
  });
}

// One article: no contents sidebar, the date, and when its pictures were
// last taken again.
export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const { default: Content, meta } = await loadArticle(slug);
  return (
    <article className="w-full min-w-0">
      <div className="flex items-center justify-between gap-4">
        <Breadcrumbs
          trail={[{ name: "Vibely", href: "/" }, { name: "Blog", href: "/blog" }, { name: kindTitles[meta.kind] }]}
          page={{ name: meta.title, href: `/blog/${slug}` }}
        />
        <ShareButton title={meta.title} />
      </div>

      {/* What search indexes, under the kind of article. The date is left out. */}
      <div data-pagefind-body data-pagefind-meta={`chapter:${kindTitles[meta.kind]}`}>
        <h1 className="mt-4 text-3xl font-semibold leading-10 tracking-tight text-zinc-50">
          {meta.title}
        </h1>
        <p data-pagefind-ignore className="mt-3 text-sm text-zinc-500">
          {formatDate(meta.date)}
          {meta.updated && meta.updated !== meta.date && <> · Updated {formatDate(meta.updated)}</>}
        </p>

        <Content />
      </div>

      <StillHaveQuestions />
    </article>
  );
}
