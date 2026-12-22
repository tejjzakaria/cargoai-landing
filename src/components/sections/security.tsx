import type { Content } from "@/content";
import { Shot } from "../screens/shots";
import details from "@/assets/screens/private-details.webp";

const hexagon = "M50 2 91.6 26v48L50 98 8.4 74V26z";

export function Security({ content }: { content: Content }) {
  const t = content.security;
  return (
    <section id={content.sections.security} className="section overflow-hidden pt-[clamp(2rem,1rem+3vw,4rem)]">
      <div className="wrap">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <h2 className="max-w-[15ch]">{t.title}</h2>
            <p className="lead mt-5 max-w-[46ch] text-haze">{t.lead}</p>
          </div>
          <div className="relative min-w-0 py-24 sm:py-28 lg:py-48">
            {/* The hexagon of the logo, as shells around the log */}
            <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute top-1/2 left-1/2 h-[22rem] max-w-none sm:h-[26rem] lg:h-[33rem] -translate-1/2 overflow-visible" fill="none">
              <defs>
                <radialGradient id="shell">
                  <stop stopColor="#14b8a6" stopOpacity="0.5" />
                  <stop offset="1" stopColor="#14b8a6" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">
                  <stop stopColor="var(--color-glow)" />
                  <stop offset="0.45" stopColor="#14b8a6" stopOpacity="0.5" />
                  <stop offset="1" stopColor="#14b8a6" stopOpacity="0.1" />
                </linearGradient>
              </defs>
              <circle cx="50" cy="50" r="56" fill="url(#shell)" />
              {[1.12, 0.9, 0.68].map((scale, i) => (
                <path
                  key={scale}
                  d={hexagon}
                  transform={`translate(50 50) scale(${scale}) translate(-50 -50)`}
                  stroke="url(#rim)"
                  strokeWidth={0.35}
                  fill="var(--color-shell)"
                  fillOpacity={0.16 + i * 0.12}
                />
              ))}
            </svg>
            <div data-theme="dark" className="settle relative overflow-hidden rounded-[1.25rem] border border-pale/30 bg-[#07222d] shadow-[0_2.5rem_5rem_-1rem_rgb(0_0_0/0.9),0_0_60px_-12px_rgb(52_222_196/0.6)]">
              <Shot src={details} alt={t.detailsAlt} sizes="(min-width: 48rem) 660px, 480px" className="w-[30rem] sm:w-full" />
            </div>
          </div>
        </div>
        <ul role="list" className="relative mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:mt-8 lg:grid-cols-4">
          {t.points.map((point) => (
            <li
              key={point.title}
              className="relative border-t border-pale/20 pt-6 before:absolute before:-top-px before:left-0 before:h-0.5 before:w-16 before:bg-bright before:shadow-[0_0_14px_rgb(52_222_196/0.9)]"
            >
              <h3 className="text-lg leading-snug font-semibold text-balance">{point.title}</h3>
              <p className="mt-2 text-haze">{point.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
