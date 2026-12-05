import Picture from "./Picture";

// Part of a phone screenshot (1206 x 2622), cut out by a rectangle given as
// fractions of the picture, so a retaken screenshot of the same screen keeps the
// cut. The box takes the cut's shape; the rest of the picture is hidden.

export type Rect = { x: number; y: number; w: number; h: number };

const percent = (n: number) => `${n * 100}%`;

export default function CroppedPicture({
  src,
  alt,
  area,
  className = "",
}: {
  src: string;
  alt: string;
  area: Rect;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ aspectRatio: `${area.w * 1206} / ${area.h * 2622}` }}
    >
      <Picture
        src={src}
        alt={alt}
        loading="lazy"
        className="absolute max-w-none"
        style={{
          width: percent(1 / area.w),
          height: percent(1 / area.h),
          left: percent(-area.x / area.w),
          top: percent(-area.y / area.h),
        }}
      />
    </div>
  );
}
