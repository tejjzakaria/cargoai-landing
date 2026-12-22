import type { ReactNode } from "react";

/**
 * Frames for the interface images. The screens are live HTML, so they stay sharp and translatable,
 * but to assistive technology each one is a single image with an alt text.
 */
export function Picture({ alt, className = "", children }: { alt: string; className?: string; children: ReactNode }) {
  return (
    <div role="img" aria-label={alt} className={className}>
      <div aria-hidden="true" className="contents">
        {children}
      </div>
    </div>
  );
}

export function Laptop({ children }: { children: ReactNode }) {
  return (
    <div>
      <div data-theme="dark" className="rounded-t-[1.5em] border border-b-0 border-pale/35 bg-[#0b2029] p-[0.7em] pb-[0.9em] shadow-[inset_0_1px_0_rgb(255_255_255/0.22),0_-1.5em_7em_-1em_rgb(52_222_196/0.38)]">
        <div className="overflow-hidden rounded-[0.7em] border border-edge">{children}</div>
      </div>
      <div data-theme="dark" className="relative mx-[-2.2%] h-[1.1em] rounded-b-[1.1em] border-t border-pale/45 bg-linear-to-b from-[#35545e] to-[#0c1f28] shadow-[0_2.5em_4em_-0.5em_rgb(0_0_0/0.8)]">
        <div className="absolute top-0 left-1/2 h-[0.45em] w-[11em] -translate-x-1/2 rounded-b-[0.5em] bg-[#0c1f28]" />
      </div>
    </div>
  );
}

export function Window({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div data-theme="dark" className={`screen overflow-hidden rounded-[1.2em] border border-pale/20 shadow-[inset_0_1px_0_rgb(255_255_255/0.1),0_2.5em_5em_-1.5em_rgb(0_0_0/0.9)] ${className}`}>
      {children}
    </div>
  );
}
