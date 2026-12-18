import {
  Check,
  LayoutDashboard,
  Plus,
  ScanText,
  UsersRound,
} from "lucide-react";
import type { CSSProperties } from "react";
import { exampleDrivers, prices } from "@/config/prices";
import type { Content } from "@/content";
import { LitButton } from "../lit-button";

const icons = [LayoutDashboard, UsersRound, ScanText];
/** Where the light falls on each card, so the three do not look stamped out. */
const light = ["0% 0%", "50% 0%", "100% 0%"];

function euro(amount: number, locale: string) {
  return new Intl.NumberFormat(locale.replace("_", "-"), {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

function Missing({ children }: { children: string }) {
  return (
    <span className="inline-block rounded-full border border-dashed border-warn px-3 py-0.5 font-sans text-sm font-normal tracking-normal text-warn">
      {children}
    </span>
  );
}

/** An amount from the settings, or a marked place for it. */
function Amount({
  value,
  locale,
  missing,
}: {
  value: number | null;
  locale: string;
  missing: string;
}) {
  if (value === null) {
    return (
      <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <span
          aria-hidden="true"
          className="font-display text-[2.5rem] leading-none text-haze"
        >
          € –
        </span>
        <Missing>{missing}</Missing>
      </span>
    );
  }
  return (
    <span className="font-display text-[2.5rem] leading-none tracking-tight">
      {euro(value, locale)}
    </span>
  );
}

export function Pricing({ content }: { content: Content }) {
  const t = content.pricing;
  const amounts = [prices.base, prices.perDriver, prices.aiCredit];
  const n = (text: string) => text.replace("{n}", String(exampleDrivers));
  const total =
    prices.base !== null && prices.perDriver !== null
      ? prices.base + exampleDrivers * prices.perDriver
      : null;
  const value = (amount: number | null) =>
    amount === null ? (
      <>
        <span aria-hidden="true" className="text-haze">
          –
        </span>
        <span className="sr-only">{t.missing}</span>
      </>
    ) : (
      euro(amount, content.locale)
    );

  return (
    <section id={content.sections.pricing} className="section">
      <div className="wrap">
        <div className="text-center">
          <h2 className="mx-auto max-w-[20ch]">{t.title}</h2>
          <p className="lead mx-auto mt-5 max-w-[52ch] text-haze">{t.lead}</p>
        </div>

        <div className="relative mt-12 md:mt-16">
          <div
            aria-hidden="true"
            className="absolute -inset-x-[8%] -bottom-40 h-96 bg-[radial-gradient(45%_50%_at_50%_50%,rgb(20_184_166/0.38),transparent)]"
          />

          {/* Three cards, added up: the plus discs sit in the gaps between them */}
          <ol
            role="list"
            className="relative grid gap-6 lg:grid-cols-3 lg:gap-y-0"
          >
            {t.cards.map((card, i) => {
              const Icon = icons[i];
              return (
                <li
                  key={card.title}
                  className="relative flex lg:row-span-3 lg:grid lg:grid-rows-subgrid"
                >
                  {i > 0 && (
                    <span className="absolute top-0 left-1/2 z-10 grid size-11 -translate-x-1/2 -translate-y-[calc(50%+0.75rem)] place-items-center rounded-full bg-bright text-navy shadow-[0_0_0_6px_#06151e,0_0_30px_rgb(52_222_196/0.7)] lg:top-1/2 lg:left-0 lg:-translate-x-[calc(50%+0.75rem)] lg:-translate-y-1/2">
                      <Plus aria-hidden className="size-5" strokeWidth={2.75} />
                      <span className="sr-only">{t.plus}</span>
                    </span>
                  )}
                  <article
                    className="tile flex w-full flex-col p-7 lg:row-span-3 lg:grid lg:grid-rows-subgrid lg:gap-0 transition-[border-color,translate] duration-300 hover:-translate-y-0.5 hover:border-pale/30 sm:p-9"
                    style={{ "--at": light[i] } as CSSProperties}
                  >
                    {/* Three rows, lined up across the cards so the amounts sit at one height */}
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="hex grid size-12 place-items-center bg-bright/15 text-bright">
                          <Icon aria-hidden className="size-[1.35rem]" />
                        </span>
                        <span className="text-sm text-haze">
                          {t.step} {i + 1} {t.of} {t.cards.length}
                        </span>
                      </div>

                      <h3 className="mt-6 text-[1.375rem] leading-snug font-semibold">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-haze">{card.text}</p>
                    </div>

                    <div className="mt-6 border-y border-pale/12 py-6">
                      <Amount
                        value={amounts[i]}
                        locale={content.locale}
                        missing={t.missing}
                      />
                      <p className="mt-3 text-[0.9375rem] text-haze">
                        {card.unit}
                      </p>
                    </div>

                    <div>
                      <p className="mt-6 text-[0.9375rem] font-semibold text-pale">
                        {card.listTitle}
                      </p>
                      <ul role="list" className="mt-4 grid gap-3">
                        {card.items.map((item) => (
                          <li
                            key={item}
                            className="flex gap-3 text-[0.9375rem] leading-snug"
                          >
                            <Check
                              aria-hidden
                              className="mt-0.5 size-4 shrink-0 text-bright"
                              strokeWidth={3}
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>

          {/* The sum for one company size, next to the way to get the real price */}
          <div className="glass relative mt-6 grid gap-10 rounded-[1.75rem] bg-panel/85 p-7 sm:p-9 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-16">
            <div>
              <p className="text-[0.9375rem] font-semibold text-bright">
                {t.example.title}
              </p>
              <h3 className="mt-2 text-[1.375rem] leading-snug font-semibold">
                {n(t.example.lead)}
              </h3>
              <dl className="mt-6 border-t border-pale/12 tabular-nums">
                {[
                  [t.example.base, value(prices.base)],
                  [
                    n(t.example.drivers),
                    value(
                      prices.perDriver === null
                        ? null
                        : exampleDrivers * prices.perDriver,
                    ),
                  ],
                  [t.example.ai, t.example.aiValue],
                ].map(([label, amount], i) => (
                  <div
                    key={i}
                    className="flex items-baseline justify-between gap-6 border-b border-pale/12 py-3.5"
                  >
                    <dt className="text-haze">{label}</dt>
                    <dd className="text-right font-semibold">{amount}</dd>
                  </div>
                ))}
                <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pt-5">
                  <dt className="font-semibold">{t.example.total}</dt>
                  <dd className="font-display text-[1.75rem] leading-none">
                    {total === null ? (
                      <Missing>{t.missing}</Missing>
                    ) : (
                      euro(total, content.locale)
                    )}
                  </dd>
                </div>
              </dl>
            </div>
            <div className="flex flex-col items-start gap-7 lg:items-center lg:text-center">
              <p className="lead max-w-[30ch]">{t.text}</p>
              <LitButton href={`#${content.sections.demo}`}>{t.cta}</LitButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
