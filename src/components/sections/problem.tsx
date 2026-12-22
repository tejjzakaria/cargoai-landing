import { Check, ImageIcon } from "lucide-react";
import type { Content } from "@/content";

type Artefacts = Content["problem"]["artefacts"];

function NowArtefact({ row, t }: { row: number; t: Artefacts }) {
  if (row === 0) {
    return (
      <div className="flex w-full max-w-64 -rotate-2 flex-col items-start gap-1.5">
        {t.chat.map((line, i) => (
          <span key={line} className={`rounded-xl px-3 py-1.5 text-navy ${i === 0 ? "self-end bg-[#cfe3d3]" : "bg-[#d9e0e1]"}`}>
            {line}
          </span>
        ))}
      </div>
    );
  }
  if (row === 1) {
    return (
      <div className="flex w-52 rotate-3 flex-col gap-2 rounded-lg bg-[#d9e0e1] p-2 pb-3 text-navy">
        <span className="flex h-16 items-center justify-center rounded-md bg-[#b4c1c4] text-navy">
          <ImageIcon className="size-5" />
        </span>
        <span className="px-1">
          <span className="block text-soft">{t.photo.name}</span>
          {t.photo.line}
        </span>
      </div>
    );
  }
  return (
    <div className="w-full max-w-64 -rotate-1 border-t border-l border-[#a9b8bb] bg-[#d9e0e1] text-navy tabular-nums">
      {t.sheet.map((cells, i) => (
        <div key={i} className={`grid grid-cols-3 ${i === 0 ? "bg-[#c3ced0]" : ""}`}>
          {cells.map((cell) => (
            <span key={cell} className="border-r border-b border-[#a9b8bb] px-2.5 py-1">
              {cell}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

function WithArtefact({ row, t }: { row: number; t: Artefacts }) {
  const item = [t.openShift, t.check, t.pay][row];
  return (
    <div className="w-full max-w-64 rounded-2xl border border-bright/45 bg-panel px-4 py-3 shadow-[0_0_40px_-6px_rgb(52_222_196/0.5)]">
      <span className="block font-semibold">{item.title}</span>
      <span className="mt-0.5 flex items-center gap-1.5 text-accent">
        <Check className="size-4" strokeWidth={2.5} />
        {item.status}
      </span>
    </div>
  );
}

const columns = ["lg:col-start-1", "lg:col-start-2", "lg:col-start-3"];

export function Problem({ content }: { content: Content }) {
  const t = content.problem;
  return (
    <section className="section">
      <div className="wrap">
        <div className="mx-auto max-w-[46rem] text-center">
          <h2>{t.title}</h2>
          <p className="lead mx-auto mt-5 max-w-[46ch] text-haze">{t.lead}</p>
        </div>

        {/* Above the lit line: how it goes now. Below it: the same thing in CargoAI. */}
        <div className="relative mt-14 grid gap-5 lg:mt-20 lg:grid-cols-3 lg:grid-rows-[auto_1fr_auto_auto_auto] lg:gap-y-0">
          <div aria-hidden="true" className="pointer-events-none relative hidden lg:col-span-3 lg:col-start-1 lg:row-start-3 lg:block">
            <div className="absolute inset-x-[-4%] bottom-0 h-64 bg-[radial-gradient(50%_100%_at_50%_100%,rgb(52_222_196/0.34),rgb(14_124_112/0.16)_45%,transparent_75%)]" />
            <div className="only-dark absolute inset-x-[-4%] top-0 h-72 bg-[radial-gradient(50%_100%_at_50%_0,rgb(4_60_93/0.75),transparent_75%)]" />
            <div className="absolute inset-x-[-4%] top-0 h-0.5 bg-[linear-gradient(90deg,transparent,#34dec4_18%,#d8fffa_50%,#34dec4_82%,transparent)] shadow-[0_0_24px_rgb(52_222_196/0.9)]" />
          </div>
          {t.rows.map((row, i) => (
            <div
              key={row.topic}
              className={`${columns[i]} relative flex flex-col rounded-[1.75rem] border border-pale/13 bg-[linear-gradient(180deg,var(--tile-top),var(--tile-bottom)_48%,var(--column-end,#07303a))] light:[--column-end:#e3f5f2] px-6 pt-7 pb-8 lg:row-span-5 lg:row-start-1 lg:grid lg:grid-rows-subgrid lg:rounded-none lg:border-0 lg:bg-none lg:px-8 lg:py-0`}
            >
              <div>
                <h3 className="text-2xl font-semibold">{row.topic}</h3>
                <p className="mt-3 text-haze">
                  <span className="mr-1.5 font-semibold text-ink">{t.nowLabel}</span>
                  {row.now}
                </p>
              </div>
              <div aria-hidden="true" className="flex min-h-40 items-center justify-center py-6 text-[0.875rem] leading-snug lg:pb-12">
                <NowArtefact row={i} t={t.artefacts} />
              </div>
              <div
                aria-hidden="true"
                className="-mx-6 h-0.5 bg-[linear-gradient(90deg,transparent,var(--color-pale),transparent)] shadow-[0_0_22px_rgb(52_222_196/0.9)] lg:invisible"
              />
              <div aria-hidden="true" className="flex justify-center pt-8 pb-6 text-[0.9375rem] leading-snug lg:pt-12">
                <WithArtefact row={i} t={t.artefacts} />
              </div>
              <p className="text-mist">
                <span className="mr-1.5 font-semibold text-accent">{t.withLabel}</span>
                {row.with}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
