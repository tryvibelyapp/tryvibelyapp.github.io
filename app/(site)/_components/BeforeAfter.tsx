// Two editor screenshots side by side, cut to the preview: the clip as it is and the
// same clip with an effect on it. Both are real Simulator screenshots of the same
// square project (1206 x 2622), so the same cut fits both and a retaken one keeps it.

type Rect = { x: number; y: number; w: number; h: number };

// The square preview in a 1:1 project, as fractions of the full screenshot.
const squarePreview: Rect = { x: 0.0572, y: 0.1327, w: 0.8856, h: 0.4073 };

const percent = (n: number) => `${n * 100}%`;

function Cut({ src, alt, label, area }: { src: string; alt: string; label: string; area: Rect }) {
  return (
    <figure className="min-w-0 flex-1">
      <div
        className="relative overflow-hidden rounded-xl border border-zinc-800"
        style={{ aspectRatio: `${area.w * 1206} / ${area.h * 2622}` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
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
      <figcaption data-pagefind-ignore className="mt-2 text-center text-xs font-medium text-zinc-400">{label}</figcaption>
    </figure>
  );
}

export default function BeforeAfter({
  before,
  after,
  subject,
  effect,
  crop = squarePreview,
}: {
  before: string;
  after: string;
  /** What's in the picture, such as "A text clip". */
  subject: string;
  /** The effect's name, such as "Glow". */
  effect: string;
  crop?: Rect;
}) {
  return (
    <div className="mt-6 flex max-w-lg gap-3">
      <Cut src={before} alt={`${subject} with no effect`} label="Before" area={crop} />
      <Cut src={after} alt={`${subject} with ${effect}`} label="After" area={crop} />
    </div>
  );
}
