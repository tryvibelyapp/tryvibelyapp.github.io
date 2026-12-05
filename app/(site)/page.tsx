import { statSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import BeforeAfter from "./_components/BeforeAfter";
import CroppedPicture, { type Rect } from "./_components/CroppedPicture";
import { DeviceFrame } from "./_components/Device";
import LazyVideo, { type VideoSource } from "./_components/LazyVideo";
import Picture from "./_components/Picture";
import { appStoreURL } from "@/lib/app-store";
import { getTemplate, type Template } from "@/lib/templates";

// The home page: what Vibely does, shown with real app output. Every picture is
// a Simulator screenshot or a template's own export. Videos load only when they
// scroll into view (LazyVideo), and pictures are AVIF, so the page stays light on
// a slow connection.

// A video's MP4 and WebM, the smaller one first, so a browser that plays both
// downloads less. Which one is smaller varies from video to video.
function videoSources(mp4: string, webm: string): VideoSource[] {
  const size = (file: string) => statSync(path.join(process.cwd(), "public", file)).size;
  const both = [
    { src: mp4, type: "video/mp4" },
    { src: webm, type: "video/webm" },
  ];
  return both.sort((a, b) => size(a.src) - size(b.src));
}


// The part of an editor screenshot a feature card shows: the preview down to the
// top of the settings panel.
const cardCut: Rect = { x: 0, y: 0.2, w: 1, h: 0.68 };

export default async function Home() {
  const madeIn = await Promise.all(
    ["top-song-2026", "neon-ribbon-title", "pink-starburst-cover"].map((slug) => getTemplate(slug)),
  );
  const wideTemplate = await getTemplate("folded-card-player");

  return (
    <>
      {/* Hero */}
      <section className="flex w-full flex-col items-center text-center">
        <div className="w-52 sm:w-60">
          <DeviceFrame>
            <LazyVideo
              sources={videoSources("/assets/preview.mp4", "/assets/preview.webm")}
              label="Making a music visualizer in the Vibely editor"
              className="h-full w-full"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/preview.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
            </LazyVideo>
          </DeviceFrame>
        </div>
        <Eyebrow className="mt-12">Vibely</Eyebrow>
        <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-balance sm:text-5xl">
          <span className="block text-zinc-500">Make your music visible.</span>
          <span className="block text-zinc-50">Visualizers that react to your track.</span>
        </h1>
        <AppStoreBadge className="mt-8" />
        <p className="mt-6 max-w-md text-sm leading-6 text-zinc-400">
          <a
            href="https://tiktok.com/@dmsongs5"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-zinc-50"
          >
            @dmsongs5
          </a>{" "}
          built 715.1K followers and 33.2M TikTok likes using Vibely.
        </p>
      </section>

      {/* Made in Vibely: three templates playing */}
      <section className="mt-28 flex w-full flex-col items-center">
        <div className="grid w-full grid-cols-3 items-start gap-3 sm:gap-5">
          {madeIn.map((template, index) => (
            <TallVideo key={template.slug} template={template} raised={index === 1} />
          ))}
        </div>
        <SectionText
          eyebrow="Made in Vibely"
          title="Start from a template."
          className="mt-14 items-center text-center"
        >
          Each of these is a template. Open one in the app, add your song and your cover, and
          it&apos;s yours. <TextLink href="/templates">See all templates</TextLink>
        </SectionText>
      </section>

      {/* Reacting to music */}
      <section className="relative mt-32 w-full overflow-hidden">
        <BigWord>React</BigWord>
        <div className="relative flex flex-col items-center gap-10 pt-16 sm:flex-row sm:justify-center sm:gap-12 sm:pt-24">
          <div className="w-56 shrink-0 sm:w-52">
            <DeviceFrame>
              <Picture
                src="/screenshots/handbook/reaction-preset.png"
                alt="A clip's Reaction panel with Preset set to Kick and its frequency range"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
            </DeviceFrame>
          </div>
          <SectionText
            eyebrow="Reacting to music"
            title="Every bar on the kick."
            className="max-w-sm items-center text-center sm:items-start sm:text-left"
          >
            Pick what each clip listens to: the bass, the kick, the snare, the hi-hats or the
            vocals. A clip can grow on every kick or glow on the snare. Vibely also finds your
            song&apos;s tempo, so patterns can switch on every beat.{" "}
            <TextLink href="/handbook/reacting-to-music/reacting-to-music">How reacting works</TextLink>
          </SectionText>
        </div>
      </section>

      {/* Clips and the editor */}
      <section className="mt-32 flex w-full flex-col items-center">
        <SectionText
          eyebrow="Clips"
          title="Build it clip by clip."
          className="items-center text-center"
        >
          31 kinds of clips: spectrums, waveforms, particles, patterns, text, your cover art and
          more. Stack them, place them and time them to the song.
        </SectionText>
        <div className="mt-12 grid w-full grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
          <FeatureCard src="/screenshots/home/spectrum.png" alt="A Circle Spectrum clip selected, with its settings">
            <strong>Spectrums and waveforms</strong> that move with every part of your song.
          </FeatureCard>
          <FeatureCard src="/screenshots/handbook/easing.png" alt="Keyframes on a clip and the easing curves">
            <strong>Keyframes and easing</strong> to change a clip&apos;s size, place and effects
            over time.
          </FeatureCard>
          <FeatureCard src="/screenshots/handbook/orientation.png" alt="The Orientation panel with the video's shapes">
            <strong>Any shape,</strong> from 9:16 for TikTok and Reels to 1:1 for posts and 16:9
            for YouTube.
          </FeatureCard>
        </div>
        <p className="mt-10 text-sm">
          <TextLink href="/handbook/clips/spectrum">See every clip in the Handbook</TextLink>
        </p>
      </section>

      {/* Effects */}
      <section className="mt-32 w-full">
        <div className="flex flex-col items-center gap-10 rounded-3xl bg-zinc-900 p-8 sm:p-12">
          <SectionText eyebrow="Effects" title="41 effects." className="items-center text-center">
            <TextLink href="/handbook/effects/glow">Glow</TextLink>,{" "}
            <TextLink href="/handbook/effects/vhs">VHS</TextLink>,{" "}
            <TextLink href="/handbook/effects/kaleidoscope">Kaleidoscope</TextLink> and 38 more, in
            five groups: Light, Distortion, Motion, Color and Retro. Put them on one clip or on
            the whole video.
          </SectionText>
          <BeforeAfter
            before="/screenshots/handbook/effects/before-image.png"
            after="/screenshots/handbook/effects/vhs.png"
            subject="A photo"
            effect="VHS"
            className="w-full max-w-md"
          />
          <p className="text-sm">
            <TextLink href="/handbook/effects/using-effects">See all 41 effects in the Handbook</TextLink>
          </p>
        </div>
      </section>

      {/* Export */}
      <section className="relative mt-32 mb-12 w-full overflow-hidden">
        <BigWord>Export</BigWord>
        <LazyVideo
          sources={videoSources(wideTemplate.files.mp4, wideTemplate.files.webm)}
          label={`${wideTemplate.name}, a Vibely template, exported`}
          className="mt-[4.5rem] aspect-video w-full rounded-3xl bg-zinc-900 sm:mt-32"
        >
          <Picture
            src={wideTemplate.files.png}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </LazyVideo>
        <div className="mt-10">
          <p className="text-3xl font-semibold leading-tight tracking-tight text-balance sm:text-4xl">
            <span className="text-zinc-50">Export in 4K at 60 fps,</span>{" "}
            <span className="text-zinc-500">
              ready for TikTok, Reels, Shorts, YouTube and Spotify Canvas.
            </span>
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Up to 4K", "60 fps", "Saved to Photos"].map((pill) => (
              <span
                key={pill}
                className="rounded-full border border-zinc-700 px-3 py-1 text-xs font-medium uppercase tracking-wide text-zinc-300"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}

function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400 ${className}`}>
      {children}
    </p>
  );
}

function SectionText({
  eyebrow,
  title,
  className = "",
  children,
}: {
  eyebrow: string;
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`flex flex-col ${className}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">{title}</h2>
      <p className="mt-4 max-w-xl text-base leading-7 text-zinc-400 [&_strong]:font-semibold [&_strong]:text-zinc-50">
        {children}
      </p>
    </div>
  );
}

function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-medium text-zinc-50 underline underline-offset-4">
      {children}
    </Link>
  );
}

// A huge faded word behind a section, like a watermark.
function BigWord({ children }: { children: ReactNode }) {
  return (
    <p
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 select-none text-center text-[5.5rem] font-semibold leading-none tracking-tight text-white/[0.14] sm:text-[10.5rem]"
    >
      {children}
    </p>
  );
}

function AppStoreBadge({ className = "" }: { className?: string }) {
  return (
    <a href={appStoreURL} target="_blank" rel="noopener noreferrer" className={className}>
      <Image src="/assets/appstore.svg" alt="Download on the App Store" width={150} height={50} />
    </a>
  );
}

// A tall template export playing in a rounded frame, linked to its page.
function TallVideo({ template, raised }: { template: Template; raised: boolean }) {
  return (
    <Link href={template.href} className={`group block ${raised ? "" : "mt-10 sm:mt-16"}`}>
      <LazyVideo
        sources={videoSources(template.files.mp4, template.files.webm)}
        label={`${template.name}, a Vibely template`}
        className="aspect-[9/16] w-full rounded-2xl bg-zinc-900 ring-1 ring-zinc-800 transition-shadow group-hover:ring-zinc-500 sm:rounded-3xl"
      >
        <Picture
          src={template.files.png}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </LazyVideo>
      <p className="mt-3 truncate text-center text-xs font-medium text-zinc-400 sm:text-sm">
        {template.name}
      </p>
    </Link>
  );
}

// A rounded card with part of an editor screenshot and one line under it.
function FeatureCard({ src, alt, children }: { src: string; alt: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <CroppedPicture src={src} alt={alt} area={cardCut} className="rounded-3xl ring-1 ring-zinc-800" />
      <p className="px-1 text-sm leading-6 text-zinc-400 [&_strong]:font-semibold [&_strong]:text-zinc-50">
        {children}
      </p>
    </div>
  );
}
