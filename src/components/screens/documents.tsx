import { Check, Pencil, ShieldCheck } from "lucide-react";
import type { Content } from "@/content";
import { Window } from "./frames";

/** A made-up letter. The values the AI reads are marked. */
export function FineLetter({ t }: { t: Content["screens"]["fine"] }) {
  return (
    <div className="rounded-[0.6em] bg-white px-[1.7em] pt-[1.5em] pb-[1.3em] leading-[1.4] text-navy shadow-[0_2em_3.5em_-2em_rgb(0_0_0/0.8)]">
      <div className="flex items-start justify-between gap-[1em]">
        <span className="text-[1.35em] font-semibold">{t.letterTitle}</span>
        <span className="rounded-[0.4em] border border-navy px-[0.5em] py-[0.1em] font-semibold">{t.example}</span>
      </div>
      <div className="mt-[0.9em] max-w-[22em] text-soft">{t.letterIntro}</div>
      <div className="mt-[1.1em]">
        {t.letter.map(([label, value], i) => (
          <div key={label} className="grid grid-cols-[8.5em_1fr] border-t border-line py-[0.6em]">
            <span className="text-soft">{label}</span>
            <span>
              <span className="mark px-[0.25em] py-[0.1em] font-semibold" style={{ "--i": i } as React.CSSProperties}>
                {value}
              </span>
            </span>
          </div>
        ))}
      </div>
      <div className="mt-[0.9em] border-t border-line pt-[0.9em] text-[0.92em] text-soft">{t.letterFoot}</div>
    </div>
  );
}

export function FineForm({ t }: { t: Content["screens"]["fine"] }) {
  return (
    <Window className="bg-panel">
      <div className="px-[1.4em] pt-[1.3em] pb-[1.1em]">
        <div className="flex items-baseline justify-between gap-[1em]">
          <span className="text-[1.35em] font-semibold">{t.formTitle}</span>
          <span className="text-haze">{t.formMeta}</span>
        </div>
        <div className="mt-[0.9em] grid gap-[0.5em]">
          {t.form.map((field) => (
            <div
              key={field.label}
              className={`grid grid-cols-[8.5em_minmax(0,1fr)_auto] items-center rounded-[0.65em] border bg-navy px-[0.9em] py-[0.6em] ${field.edited ? "border-warn/70" : "border-edge"}`}
            >
              <span className="text-haze">{field.label}</span>
              <span className="min-w-0">
                <span className="block font-medium">{field.value}</span>
                {field.edited && <span className="block text-[0.92em] text-warn">{field.edited}</span>}
              </span>
              {field.edited ? (
                <Pencil className="size-[1.1em] text-warn" />
              ) : (
                <Check className="size-[1.15em] text-bright" strokeWidth={2.5} />
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-[0.9em] bg-bright px-[1.4em] py-[1em] text-navy">
        <ShieldCheck className="size-[1.9em] shrink-0" strokeWidth={1.8} />
        <span>
          <span className="block text-[1.08em] font-semibold">{t.checkedTitle}</span>
          <span>{t.checkedMeta}</span>
        </span>
      </div>
    </Window>
  );
}

export function PayCalculation({ t }: { t: Content["screens"]["calc"] }) {
  const line = ([label, detail, amount]: string[], minus = false) => (
    <div key={label} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-[1em] border-t border-line py-[0.65em] sm:grid-cols-[9em_minmax(0,1fr)_auto]">
      <span className="font-medium">{label}</span>
      <span className="order-last col-span-2 text-soft sm:order-none sm:col-span-1">{detail}</span>
      <span className={`text-right font-medium ${minus ? "text-soft" : ""}`}>{amount}</span>
    </div>
  );

  return (
    <div className="overflow-hidden rounded-[1.1em] bg-white leading-[1.4] text-navy tabular-nums shadow-[0_3em_6em_-1.5em_rgb(0_0_0/0.9),0_0_6em_-1em_rgb(52_222_196/0.5)]">
      <div className="px-[1.6em] pt-[1.4em] pb-[1.3em]">
        <div className="flex items-start justify-between gap-[1em]">
          <span>
            <span className="block text-[1.35em] font-semibold">{t.name}</span>
            <span className="text-soft">{t.meta}</span>
          </span>
          <span className="rounded-[0.4em] border border-navy px-[0.6em] py-[0.15em] font-semibold">{t.example}</span>
        </div>
        <div className="mt-[1.3em] mb-[0.5em] font-semibold text-deep">{t.earnedTitle}</div>
        {t.earned.map((row) => line(row))}
        <div className="mt-[1em] mb-[0.5em] font-semibold text-deep">{t.deductedTitle}</div>
        {t.deducted.map((row) => line(row, true))}
        <div className="mt-[0.2em] flex flex-wrap items-baseline justify-between gap-x-[1em] border-t-2 border-navy pt-[0.9em]">
          <span className="font-semibold">{t.totalLabel}</span>
          <span className="text-[1.9em] leading-tight font-semibold tracking-tight">{t.total}</span>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-[1.5em] gap-y-[0.3em] bg-tint px-[1.6em] py-[0.9em]">
        <span className="flex items-center gap-[0.5em] font-semibold">
          <span className="size-[0.55em] rounded-full bg-[#b36b00]" />
          {t.status}
        </span>
        <span className="text-soft">{t.footnote}</span>
      </div>
    </div>
  );
}
