import Image from "next/image";
import Link from "next/link";
import type { Template } from "@/lib/templates";

// One template as a card, on /templates and in the home page's templates
// section. The picture sits whole in a 16:9 frame: a wide template fills it, a
// tall one shows on the dark panel inside it, so nothing is cropped off. On
// hover only the frame's ring brightens. `heading` is the name's level: h2
// under the list's h1, h3 under the home page's "Templates" h2.
export default function TemplateCard({
  template,
  heading: Heading = "h2",
}: {
  template: Template;
  heading?: "h2" | "h3";
}) {
  return (
    <Link href={template.href} className="group flex min-w-0 flex-col gap-3">
      <div className="aspect-video w-full overflow-hidden rounded-xl bg-zinc-900 ring-1 ring-zinc-800 transition-shadow group-hover:ring-zinc-500">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={template.files.png}
          alt=""
          width={template.width}
          height={template.height}
          loading="lazy"
          className="h-full w-full object-contain"
        />
      </div>
      <div className="flex min-w-0 items-center gap-3">
        <Image
          src="/assets/logo.png"
          alt=""
          width={40}
          height={40}
          className="h-10 w-10 shrink-0 rounded-xl"
        />
        <div className="flex min-w-0 flex-col">
          <Heading className="truncate text-base font-semibold leading-6 text-zinc-50">
            {template.name}
          </Heading>
          <p className="text-sm leading-5 text-zinc-400">Editorial</p>
        </div>
      </div>
    </Link>
  );
}
