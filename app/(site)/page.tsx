import Image from "next/image";
import Link from "next/link";
import TemplateCard from "./_components/TemplateCard";
import { appStoreURL } from "@/lib/app-store";
import { getTemplates, templatesIntro } from "@/lib/templates";

export default async function Home() {
  // The two newest templates, as the same cards as /templates.
  const templates = (await getTemplates()).slice(0, 2);
  return (
    <>
      <video
        muted
        loop
        autoPlay
        playsInline
        poster="/assets/preview.jpg"
        preload="none"
        className="max-w-[200px] rounded-[20px]"
      >
        <source src="/assets/preview.webm" type="video/webm" />
        <source src="/assets/preview.mp4" type="video/mp4" />
      </video>
      <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
        <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
          Vibely - Music Visualizer for iOS & Mac
        </h1>
        <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          <a
            href="https://tiktok.com/@dmsongs5"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-zinc-950 dark:text-zinc-50"
          >
            @dmsongs5
          </a>{" "}
          built 715.1K followers and 33.2M TikTok likes using Vibely. Now it&apos;s
          your turn. 17 visualizers, 8 patterns, 41 effects. 4K/60fps export.
        </p>
        <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Your music deserves great visuals.
        </p>
      </div>
      <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
        <a
          className="flex items-center justify-center gap-2 rounded-full transition-colors"
          href={appStoreURL}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src="/assets/appstore.svg"
            alt="AppStore"
            width={200}
            height={200 * 0.29333333333}
          />
        </a>
      </div>
      <section className="mt-6 flex w-full flex-col gap-6">
        <div className="flex flex-col items-center gap-2 text-center sm:items-start sm:text-left">
          <h2 className="text-2xl font-semibold leading-8 tracking-tight text-zinc-50">Templates</h2>
          <p className="max-w-md text-base leading-7 text-zinc-400">{templatesIntro}</p>
        </div>
        <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2">
          {templates.map((template) => (
            <TemplateCard key={template.slug} template={template} heading="h3" />
          ))}
        </div>
        <p className="text-center text-base sm:text-left">
          <Link href="/templates" className="font-medium text-zinc-50 underline underline-offset-4">
            See all templates
          </Link>
        </p>
      </section>
    </>
  );
}
