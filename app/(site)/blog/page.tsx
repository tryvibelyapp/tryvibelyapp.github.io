import type { Metadata } from "next";
import ArticleList from "../_components/ArticleList";
import Breadcrumbs from "../_components/Breadcrumbs";
import StillHaveQuestions from "../_components/StillHaveQuestions";
import { getArticles } from "@/lib/articles";
import { pageMetadata, siteBanner } from "@/lib/social";

export const metadata: Metadata = pageMetadata({
  title: "Vibely Blog: Tutorials and News",
  description:
    "Step-by-step tutorials for making music visualizer videos with Vibely on iPhone, and news about the app.",
  path: "/blog",
  type: "website",
  image: siteBanner,
});

export default async function ArticlesPage() {
  const articles = await getArticles();
  return (
    <div className="flex w-full flex-col gap-6">
      <Breadcrumbs
        trail={[{ name: "Vibely", href: "/" }, { name: "Blog", href: "/blog" }]}
        page={{ name: "Blog", href: "/blog" }}
      />
      <h1 className="text-3xl font-semibold leading-10 tracking-tight text-zinc-50">Blog</h1>
      <p className="max-w-2xl text-base leading-7 text-zinc-400">
        Tutorials that walk you through making something with Vibely, step by step, and news
        about the app.
      </p>
      <ArticleList articles={articles} />
      <StillHaveQuestions />
    </div>
  );
}
