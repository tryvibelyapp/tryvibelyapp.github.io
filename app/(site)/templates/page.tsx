import type { Metadata } from "next";
import Breadcrumbs from "../_components/Breadcrumbs";
import TemplateCard from "../_components/TemplateCard";
import { pageMetadata, siteBanner } from "@/lib/social";
import { getTemplates, templatesIntro } from "@/lib/templates";

export const metadata: Metadata = pageMetadata({
  title: "Vibely Templates",
  description: templatesIntro,
  path: "/templates",
  type: "website",
  image: siteBanner,
});

// The /templates gallery, inside the site's column like every other page: one
// column on a phone, two from sm. The card is shared with the home page.
export default async function TemplatesPage() {
  const templates = await getTemplates();
  return (
    <div className="flex w-full flex-col gap-6">
      <Breadcrumbs
        trail={[{ name: "Vibely", href: "/" }, { name: "Templates", href: "/templates" }]}
        page={{ name: "Templates", href: "/templates" }}
      />
      <h1 className="text-3xl font-semibold leading-10 tracking-tight text-zinc-50">Templates</h1>
      <p className="max-w-2xl text-base leading-7 text-zinc-400">{templatesIntro}</p>
      <div className="mt-2 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2">
        {templates.map((template) => (
          <TemplateCard key={template.slug} template={template} />
        ))}
      </div>
    </div>
  );
}
