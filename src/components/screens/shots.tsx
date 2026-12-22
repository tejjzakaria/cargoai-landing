import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

/** Real screenshots of CargoAI with demo data. The files are in src/assets/screens. */
type Shot = { src: StaticImageData; alt: string; sizes: string; first?: boolean; className?: string };

export function Shot({ src, alt, sizes, first = false, className = "" }: Shot) {
  return (
    <Image
      src={src}
      alt={alt}
      sizes={sizes}
      quality={90}
      preload={first}
      fetchPriority={first ? "high" : undefined}
      className={`block h-auto max-w-none select-none ${className}`}
    />
  );
}

/** 20em wide; set the font-size on the parent to scale it. */
export function PhoneShot({ className = "", ...shot }: Shot) {
  return (
    <div
      data-theme="dark"
      className={`w-[20em] shrink-0 rounded-[3.1em] border border-pale/40 bg-[#0b2029] p-[0.5em] shadow-[inset_0_1px_0_rgb(255_255_255/0.28),0_2.5em_5em_-1em_rgb(0_0_0/0.85),0_0_5em_-1em_rgb(52_222_196/0.4)] ${className}`}
    >
      <div className="overflow-hidden rounded-[2.6em] border border-edge">
        <Shot {...shot} className="w-full" />
      </div>
    </div>
  );
}

/**
 * A close-up: the screenshot keeps a readable size and runs off the right and bottom edge of its tile.
 * `className` sets the height of the view, `width` the width of the picture.
 */
export function CloseUp({ width, className = "", children, ...shot }: Shot & { width: string; children?: ReactNode }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div data-theme="dark" className="h-full overflow-hidden rounded-tl-[1.1rem] border-t border-l border-pale/25 bg-[#05141e] shadow-[0_0_60px_-10px_rgb(52_222_196/0.35)]">
        <Shot {...shot} className={width} />
      </div>
      {children}
    </div>
  );
}
