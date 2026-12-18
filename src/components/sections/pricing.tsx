import { Plus } from "lucide-react";
import type { Content } from "@/content";
import { LitButton } from "../lit-button";

export function Pricing({ content }: { content: Content }) {
  const t = content.pricing;
  return (
    <section id={content.sections.pricing} className="section">
      <div className="wrap text-center">
        <h2 className="mx-auto max-w-[20ch]">{t.title}</h2>

        <div className="relative mt-12 md:mt-16">
          <div
            aria-hidden="true"
            className="absolute -inset-x-[8%] -bottom-44 h-80 bg-[radial-gradient(45%_50%_at_50%_50%,rgb(20_184_166/0.42),transparent)]"
          />
          {/* One bar of three parts: the price is the sum */}
          <div className="glass relative grid rounded-[2rem] bg-panel/80 lg:grid-cols-3">
            {t.parts.map((part, i) => (
              <div key={part.title} className="relative px-7 py-10 max-lg:not-first:border-t lg:px-9 lg:py-14 lg:not-first:border-l border-pale/15">
                {i > 0 && (
                  <div className="absolute top-0 left-1/2 grid size-12 -translate-1/2 place-items-center rounded-full bg-bright text-navy shadow-[0_0_0_7px_#0a1f29,0_0_34px_rgb(52_222_196/0.7)] lg:top-1/2 lg:left-0">
                    <Plus aria-hidden className="size-6" strokeWidth={2.5} />
                    <span className="sr-only">{t.plus}</span>
                  </div>
                )}
                <h3 className="text-[1.375rem] leading-snug font-semibold text-balance lg:text-[1.625rem]">{part.title}</h3>
                <p className="mx-auto mt-3 max-w-[26ch] text-haze">{part.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mt-12 flex flex-col items-center gap-9">
          <p className="lead max-w-[44ch]">{t.text}</p>
          <LitButton href={`#${content.sections.demo}`}>{t.cta}</LitButton>
        </div>
      </div>
    </section>
  );
}
