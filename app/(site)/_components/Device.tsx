import type { ReactNode } from "react";
import Picture from "./Picture";

// An iPhone screenshot inside the device mockup the App Store screenshots use.
// The screen rectangle is measured inside the mockup (Services/appstore/store/
// Vibely/shots.json in the iOS repo); the mockup paints over the screen so the
// Dynamic Island stays on top.
export default function Device({ src, alt }: { src: string; alt: string }) {
  return (
    <DeviceFrame>
      <Picture src={src} alt={alt} className="absolute inset-0 h-full w-full object-cover object-top" />
    </DeviceFrame>
  );
}

// The same mockup around anything shaped like the screen (1206 x 2622), such as
// a video of the app.
export function DeviceFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative aspect-[446/920] w-full">
      <div
        className="absolute overflow-hidden"
        style={{ left: "4.48%", top: "2.5%", width: "90.13%", height: "95%", borderRadius: "3.9% / 1.8%" }}
      >
        {children}
      </div>
      <Picture
        src="/assets/handbook/bezel-iphone.png"
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
    </div>
  );
}
