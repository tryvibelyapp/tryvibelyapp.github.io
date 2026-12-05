import type { Metadata } from "next";
import HandbookPage from "../_components/HandbookPage";
import { introductionHref, loadIntroduction } from "@/lib/handbook";
import { cardFor, pageMetadata } from "@/lib/social";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await loadIntroduction();
  return pageMetadata({
    title: "Vibely Handbook",
    description: meta.description,
    path: introductionHref,
    image: cardFor(introductionHref, "Vibely Handbook"),
    type: "website",
  });
}

export default async function IntroductionPage() {
  const { default: Content, meta } = await loadIntroduction();
  return (
    <HandbookPage href={introductionHref} title={meta.title}>
      <Content />
    </HandbookPage>
  );
}
