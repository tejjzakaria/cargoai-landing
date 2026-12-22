import type { CSSProperties } from "react";
import type { Content } from "@/content";

/* The steps sit on the rim of a circle 240cqw wide. `drop` is how far the rim has fallen at each step. */
const radius = 120;
const spread = 15.6;

function place(i: number, count: number) {
  const x = (i - (count - 1) / 2) * spread;
  const drop = radius - Math.sqrt(radius * radius - x * x);
  return { "--x": `${(50 + x).toFixed(2)}cqw`, "--drop": `${drop.toFixed(2)}cqw` } as CSSProperties;
}

export function Day({ content }: { content: Content }) {
  const t = content.day;
  return (
    <section id={content.sections.day} className="relative overflow-hidden pt-[clamp(4rem,2rem+6vw,8rem)] max-lg:pb-20">
      <div className="wrap text-center">
        <h2>{t.title}</h2>
        <p className="lead mx-auto mt-5 max-w-[44ch] text-haze">{t.lead}</p>
      </div>

      <div className="day relative mt-12 lg:mt-36 lg:h-[30rem]">
        <div aria-hidden="true" className="planet-view absolute inset-x-0 -top-56 bottom-0 hidden overflow-hidden lg:block">
          <div className="planet top-56">
            <div className="glint absolute inset-0">
              <div className="absolute -top-16 left-1/2 h-32 w-[26rem] -translate-x-1/2 bg-[radial-gradient(50%_50%,rgb(216_255_250/0.95),rgb(52_222_196/0.45)_22%,transparent_70%)]" />
            </div>
          </div>
        </div>

        <ol role="list" className="relative max-lg:wrap max-lg:before:absolute max-lg:before:top-2 max-lg:before:bottom-24 max-lg:before:left-[2.05rem] max-lg:before:w-0.5 max-lg:before:bg-linear-to-b max-lg:before:from-pale max-lg:before:via-teal max-lg:before:to-deep max-lg:before:shadow-[0_0_18px_rgb(52_222_196/0.9)] md:max-lg:before:left-[3.3rem]">
          {t.steps.map((step, i) => (
            <li
              key={step.title}
              style={place(i, t.steps.length)}
              className="relative pb-10 pl-13 last:pb-0 lg:absolute lg:top-(--drop) lg:left-(--x) lg:w-[14.4cqw] lg:max-w-[14rem] lg:-translate-x-1/2 lg:p-0 lg:text-center"
            >
              <span
                aria-hidden="true"
                className="hex absolute top-0 left-0 grid size-7 place-items-center bg-pale lg:relative lg:left-auto lg:mx-auto lg:-mt-3.5 lg:size-8"
              >
                <span className="hex size-[70%] bg-page" />
                <span className="hex absolute size-[38%] bg-bright" />
              </span>
              <div className="lg:mt-5">
                <p className="text-[0.9375rem] leading-snug font-medium text-accent">{step.time}</p>
                <h3 className="mt-1 text-xl leading-tight font-semibold text-balance">{step.title}</h3>
                <p className="mt-1 text-[0.9375rem] leading-snug font-medium">{step.who}</p>
                <p className="mt-2 text-[0.9375rem] leading-normal text-haze">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <p className="wrap relative text-[0.9375rem] text-haze max-lg:mt-10 lg:text-center">{t.note}</p>
    </section>
  );
}
