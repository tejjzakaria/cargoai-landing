import type { CSSProperties } from "react";
import type { Content } from "@/content";
import { FineForm, FineLetter } from "../screens/documents";
import { Picture } from "../screens/frames";
import { Seen } from "../seen";

/* Where the five rows sit, in em from the top: left on the letter, right in the form */
const from = [9.6, 12.2, 14.8, 17.5, 20.1];
const to = [5.4, 8.5, 12.3, 16.1, 19.2];

function Wires() {
  return (
    <svg aria-hidden="true" viewBox="0 0 9 27" className="relative z-10 hidden h-[27em] w-[9em] overflow-visible lg:block" fill="none">
      {from.map((y, i) => {
        const d = `M0 ${y}C5 ${y} 4 ${to[i]} 9 ${to[i]}`;
        return (
          <g key={y}>
            <path d={d} stroke="rgb(52 222 196 / 0.35)" strokeWidth="0.09" />
            <path d={d} pathLength={1} stroke="var(--color-glow)" strokeWidth="0.15" className="pulse" style={{ "--wait": `${i * 260}ms` } as CSSProperties} />
            <circle cx="0" cy={y} r="0.24" fill="#34dec4" />
            <circle cx="9" cy={to[i]} r="0.24" fill="#34dec4" />
          </g>
        );
      })}
    </svg>
  );
}

export function Ai({ content }: { content: Content }) {
  const t = content.ai;
  return (
    <section id={content.sections.ai} className="section">
      <div className="wrap">
        <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-12">
          <h2 className="max-w-[16ch]">{t.title}</h2>
          <p className="lead max-w-[56ch] text-haze">{t.lead}</p>
        </div>

        <div className="relative mt-12 md:mt-16">
          <div
            aria-hidden="true"
            className="absolute -inset-x-[12%] -inset-y-24 bg-[radial-gradient(45%_50%_at_62%_52%,rgb(20_184_166/0.36),transparent),radial-gradient(40%_45%_at_25%_60%,rgb(4_60_93/0.8),transparent)] light:bg-[radial-gradient(45%_50%_at_62%_52%,rgb(52_222_196/0.22),transparent)]"
          />
          <ol
            role="list"
            className="glass relative flex flex-col gap-3 rounded-[1.75rem] p-5 md:flex-row md:items-center md:gap-0 md:rounded-full md:py-3 md:pr-6 md:pl-3"
          >
            {t.steps.map((step, i) => (
              <li
                key={step}
                className="flex items-center gap-3 font-semibold md:flex-1 md:whitespace-nowrap md:after:mr-3 md:after:h-px md:after:flex-1 md:after:bg-linear-to-r md:after:from-bright/70 md:after:to-bright/15 md:last:flex-none md:last:after:hidden lg:after:mx-5"
              >
                <span aria-hidden="true" className="hex grid size-9 place-items-center bg-bright text-[0.9375rem] text-navy">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>

          <Seen className="marks relative mt-8 grid items-start gap-8 text-[0.8125rem] sm:text-[0.9375rem] lg:mt-12 lg:grid-cols-[5fr_auto_6fr] lg:gap-0">
            <Picture alt={t.docAlt}>
              <FineLetter t={content.screens.fine} />
            </Picture>
            <Wires />
            <Picture alt={t.formAlt}>
              <FineForm t={content.screens.fine} />
            </Picture>
          </Seen>
        </div>
      </div>
    </section>
  );
}
