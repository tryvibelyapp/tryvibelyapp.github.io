import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { formatTemplateDate, getTemplate, getTemplates } from "@/lib/templates";

type Params = { slug: string };

const appStoreURL = "https://apps.apple.com/app/id1528056717";

export async function generateStaticParams(): Promise<Params[]> {
  return (await getTemplates()).map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const template = await getTemplate(slug);
  const title = `${template.name} - Vibely template`;
  // A page's openGraph replaces the root layout's whole, so it sets its own
  // url and picture: the preview's first frame, what a DM link shows.
  return {
    title: { absolute: title },
    description: template.line,
    alternates: { canonical: template.href },
    openGraph: {
      type: "website",
      url: template.href,
      title,
      description: template.line,
      siteName: "Vibely - Music Visualizer",
      images: [
        {
          url: template.files.png,
          width: template.width,
          height: template.height,
          alt: template.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: template.line,
      images: [template.files.png],
    },
  };
}

// One template, on the site's background inside its column like the handbook
// and article pages, with no panel around it. The column is too narrow for two
// columns, so at every width it stacks: the preview, Download template and its
// two small lines first, then the name and how to use it.
export default async function TemplatePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const template = await getTemplate(slug);
  const { width, height } = template;
  return (
    <article className="flex w-full min-w-0 flex-col">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-zinc-400">
        <Link href="/" className="hover:text-zinc-50">
          Vibely
        </Link>
        <span aria-hidden>›</span>
        <Link href="/templates" className="hover:text-zinc-50">
          Templates
        </Link>
        <span aria-hidden>›</span>
        <span>{template.name}</span>
      </nav>

      <div className="mt-4 flex flex-col gap-8">
        <div className="flex min-w-0 flex-col items-center gap-5">
          {/* The template's own shape from its picture, set before anything
              loads so nothing jumps. A tall one is held to about 80% of the
              window's height so it fits a laptop screen. */}
          <div
            className="w-full overflow-hidden rounded-2xl bg-zinc-900"
            style={{
              aspectRatio: `${width} / ${height}`,
              maxWidth: `min(100%, calc(80svh * ${width} / ${height}))`,
            }}
          >
            <video
              muted
              loop
              autoPlay
              playsInline
              poster={template.files.png}
              aria-label={`Preview of ${template.name}`}
              className="h-full w-full object-contain"
            >
              <source src={template.files.webm} type="video/webm" />
              <source src={template.files.mp4} type="video/mp4" />
            </video>
          </div>

          <a
            href={template.files.json}
            download={`${template.slug}.json`}
            className="rounded-full bg-zinc-50 px-8 py-3 text-base font-medium text-black hover:bg-zinc-200"
          >
            Download template
          </a>
          <div className="flex flex-col gap-1 text-center text-sm leading-6 text-zinc-400">
            {template.minVersion && <p>{`Works with Vibely v${template.minVersion} or later.`}</p>}
            <p>In Instagram or TikTok? Open this page in Safari to download the file.</p>
          </div>
        </div>

        <div className="flex min-w-0 flex-col">
          <h1 className="text-3xl font-semibold leading-10 tracking-tight text-zinc-50 sm:text-4xl sm:leading-tight">
            {template.name}
          </h1>
          <p className="mt-2 text-base text-zinc-400">
            <span className="font-semibold text-zinc-50">Editorial</span> on{" "}
            <time dateTime={template.date}>{formatTemplateDate(template.date)}</time>
          </p>

          <div className="mt-6 space-y-4 border-t border-zinc-800 pt-6 text-base leading-7 text-zinc-300">
            <p>{template.line}</p>
            <p>
              It comes with a demo song. Add your own song and cover in Vibely after you import it.
            </p>
          </div>

          <div className="mt-6 border-t border-zinc-800 pt-6">
            <h2 className="text-xl font-semibold tracking-tight text-zinc-50">How to use it</h2>
            <ol className="mt-4 ml-6 list-decimal space-y-2 text-base leading-7 text-zinc-300">
              <li>Tap Download template and save the file.</li>
              <li>Open Vibely.</li>
              <li>
                In Projects, tap the import button at the top right (the arrow into a tray) and
                pick the file from Downloads.
              </li>
            </ol>
          </div>

          <div className="mt-6 flex flex-col gap-4 border-t border-zinc-800 pt-6">
            <p className="text-base leading-7 text-zinc-300">
              New to Vibely? Get it on the App Store.
            </p>
            <a
              href={appStoreURL}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start"
            >
              <Image
                src="/assets/appstore.svg"
                alt="Download Vibely on the App Store"
                width={200}
                height={200 * 0.29333333333}
              />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
