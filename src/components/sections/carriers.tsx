import Image from "next/image";
import type { Content } from "@/content";

/**
 * The carriers' own logos (public/carriers): versions with white text for the dark theme, full colour for the light theme.
 * Heights differ per logo so they look equally large. CargoAI is not a partner of these companies: see the footer.
 */
const logos = [
  { name: "DPD", file: "dpd", width: 50, height: 21, className: "h-9" },
  { name: "GLS", file: "gls", width: 400, height: 136, className: "h-8" },
  { name: "FedEx", file: "fedex", width: 877, height: 243, className: "h-7" },
  { name: "Amazon", file: "amazon", width: 603, height: 182, className: "h-8 translate-y-1" },
  { name: "Transmission", file: "transmission", width: 1500, height: 446, className: "h-11" },
];

export function Carriers({ content }: { content: Content }) {
  return (
    <section aria-label={content.carriers.label} className="relative pt-20 pb-4 md:pt-24">
      <div className="wrap">
        <p className="text-center text-[0.9375rem] text-haze">{content.carriers.label}</p>
        <ul role="list" className="mx-auto mt-8 flex max-w-[60rem] flex-wrap items-center justify-center gap-x-12 gap-y-8 md:justify-between">
          {logos.map((logo) => (
            <li key={logo.file}>
              {/* White text on the dark theme, the carriers' own colours on the light theme */}
              {[
                { file: logo.file, theme: "only-dark opacity-90" },
                { file: `${logo.file}-colour`, theme: "only-light" },
              ].map((version) => (
                <Image
                  key={version.file}
                  src={`/carriers/${version.file}.svg`}
                  alt={logo.name}
                  width={logo.width}
                  height={logo.height}
                  unoptimized
                  className={`w-auto ${version.theme} ${logo.className}`}
                />
              ))}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
