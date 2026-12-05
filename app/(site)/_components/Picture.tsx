import { existsSync } from "node:fs";
import path from "node:path";
import type { ImgHTMLAttributes } from "react";

// A PNG from public/ served as its AVIF copy, about a tenth of the size, so pages
// load on a slow connection; browsers without AVIF get the PNG. `yarn images`
// makes the copies. Checked when the page is built: a PNG with no AVIF stops the
// build, so a new picture can't go out at full weight.
export default function Picture({
  src,
  alt,
  ...img
}: ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }) {
  const avif = src.replace(/\.png$/, ".avif");
  if (!existsSync(path.join(process.cwd(), "public", avif))) {
    throw new Error(`${src} has no AVIF copy: run \`yarn images\` and commit ${avif}.`);
  }
  return (
    <picture>
      <source srcSet={avif} type="image/avif" />
      <img src={src} alt={alt} {...img} />
    </picture>
  );
}
