import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/articles";
import { getReadingOrder } from "@/lib/handbook";
import { getTemplates } from "@/lib/templates";

// sitemap.xml: every page of the site, so search engines find them all. Built
// from the same lists the pages are, so a new page is in it with no change here.
export const dynamic = "force-static";

const site = "https://tryvibely.app";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const handbook = await getReadingOrder();
  const articles = await getArticles();
  const templates = await getTemplates();
  return [
    { url: site },
    ...handbook.map((page) => ({ url: `${site}${page.href}` })),
    { url: `${site}/articles` },
    ...articles.map((article) => ({
      url: `${site}${article.href}`,
      lastModified: article.updated ?? article.date,
    })),
    { url: `${site}/templates` },
    ...templates.map((template) => ({ url: `${site}${template.href}` })),
    { url: `${site}/support` },
    { url: `${site}/privacy` },
    { url: `${site}/terms` },
  ];
}
