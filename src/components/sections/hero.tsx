import type { CSSProperties } from "react";
import type { Content } from "@/content";
import { Light } from "../light";
import { LitButton } from "../lit-button";
import { Laptop } from "../screens/frames";
import { PhoneShot, Shot } from "../screens/shots";
import today from "@/assets/screens/app-today.webp";
import planning from "@/assets/screens/planning.webp";

const wait = (ms: number) => ({ "--wait": `${ms}ms` }) as CSSProperties;

export function Hero({ content }: { content: Content }) {
  const { hero, common } = content;
  // The headline breaks after the comma when both halves fit.
  const [first, ...rest] = hero.title.split(/(?<=,) /);
  return (
    <section className="relative isolate overflow-hidden">
      <Light mode="curtain" className="-z-10 h-[62rem] max-md:h-[52rem]" />
      <div className="wrap pt-32 text-center lg:pt-[8.5rem]">
        <p className="mx-auto w-fit rounded-full border border-bright/25 bg-[#062129]/85 px-4 py-1.5 text-[0.9375rem] font-medium text-bright">
          {hero.badge}
        </p>
        <h1 className="mx-auto mt-6 max-w-[17ch] lg:max-w-none">
          <span className="lg:block">{first}</span> <span className="lg:block">{rest.join(" ")}</span>
        </h1>
        <p className="lead mx-auto mt-6 max-w-[47ch] text-[#e0eeee]">{hero.lead}</p>
        <div className="mt-9 flex flex-col items-center justify-center gap-6 sm:flex-row">
          <LitButton href={`#${content.sections.demo}`}>{common.demo}</LitButton>
          <a href={`#${content.sections.day}`} className="btn btn-glass min-h-[3.75rem] px-7">
            {hero.secondary}
          </a>
        </div>
      </div>

      <div className="enter relative mx-auto mt-16 max-w-[90rem] px-5 pb-24 md:mt-20 md:px-10 md:pb-28" style={wait(120)}>
        <div className="relative">
          {/* On a phone the laptop keeps a readable size, skips the menu and runs off the right edge. */}
          <div className="lift relative w-[46rem] text-[0.6875rem] md:w-[92%] lg:mx-auto lg:w-[86%]">
            <Laptop>
              <div className="flex aspect-[1702/1040] justify-end overflow-hidden md:aspect-auto">
                <Shot
                  src={planning}
                  alt={hero.laptopAlt}
                  first
                  sizes="(min-width: 90rem) 1180px, (min-width: 48rem) 86vw, 860px"
                  className="max-md:h-full max-md:w-auto md:w-full"
                />
              </div>
            </Laptop>
          </div>
          <div className="absolute right-0 -bottom-14 text-[0.5625rem] sm:text-[0.625rem] lg:text-[clamp(0.6875rem,0.95vw,0.875rem)]">
            <PhoneShot src={today} alt={hero.phoneAlt} sizes="280px" first />
          </div>
        </div>
      </div>
    </section>
  );
}
