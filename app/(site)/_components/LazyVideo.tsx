"use client";

import { useEffect, useRef, useState } from "react";

// A muted looping video that costs nothing until it's on screen: it downloads and
// plays only once it scrolls into view, and pauses when it leaves. Until then the
// poster (`children`, usually a light AVIF Picture) shows in its place. It never
// plays on its own for a visitor who asked for less motion or to save data; they
// keep the poster.

type Connection = { saveData?: boolean };

export type VideoSource = { src: string; type: string };

export default function LazyVideo({
  sources,
  label,
  className = "",
  children,
}: {
  /** The files to choose from, smallest first: the browser takes the first it can play. */
  sources: VideoSource[];
  /** What the video shows, for screen readers. */
  label: string;
  className?: string;
  /** The poster, shown until the video plays. */
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [isOn, setOn] = useState(false);
  const [isPlaying, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const saveData = (navigator as Navigator & { connection?: Connection }).connection?.saveData;
    const lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (saveData || lessMotion) return;
    let hasSources = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          video.pause();
        } else if (!hasSources) {
          // The first time: add the sources, which the effect below loads.
          hasSources = true;
          setOn(true);
        } else {
          void video.play().catch(() => {});
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  // Sources added after the first render aren't picked up until load().
  useEffect(() => {
    const video = ref.current;
    if (!isOn || !video) return;
    video.load();
    void video.play().catch(() => {});
  }, [isOn]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {children}
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        onPlaying={() => setPlaying(true)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
          isPlaying ? "opacity-100" : "opacity-0"
        }`}
      >
        {isOn && sources.map(({ src, type }) => <source key={src} src={src} type={type} />)}
      </video>
    </div>
  );
}
