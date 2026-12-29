"use client";

import { Check } from "lucide-react";
import { useId, useState, type CSSProperties } from "react";
import { drivers, plans, recommendedPlan } from "@/config/prices";
import type { Content } from "@/content";
import { euro } from "@/lib/euro";

/** Where the light falls on each card, so the three do not look stamped out. */
const light = ["0% 0%", "50% 0%", "100% 0%"];

/** The driver slider and the three plans. Each card shows the amount per month for the chosen number of drivers. */
export function PlanCards({ t, locale, demo }: { t: Content["pricing"]; locale: string; demo: string }) {
  const [count, setCount] = useState(drivers.start);
  const id = useId();
  const n = (text: string, number = count) => text.replace("{n}", String(number));
  const fill = `${((count - drivers.min) / (drivers.max - drivers.min)) * 100}%`;

  return (
    <>
      <div className="glass relative mx-auto max-w-[44rem] rounded-[1.75rem] bg-panel/85 px-6 py-5 sm:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <label htmlFor={id} className="font-semibold">
            {t.slider.label}
          </label>
          <span aria-hidden="true" className="text-[1.375rem] font-semibold text-accent tabular-nums">
            {n(t.slider.value)}
          </span>
        </div>
        <input
          id={id}
          type="range"
          min={drivers.min}
          max={drivers.max}
          step={drivers.step}
          value={count}
          onChange={(event) => setCount(Number(event.target.value))}
          aria-valuetext={n(t.slider.value)}
          aria-describedby={`${id}-note`}
          className="slider mt-2"
          style={{ "--fill": fill } as CSSProperties}
        />
        <p id={`${id}-note`} className="text-[0.9375rem] text-haze">
          {n(t.slider.note, drivers.min)}
        </p>
      </div>

      {/* Four rows lined up across the cards: plan, amount, prices, contents */}
      <ul role="list" className="relative mt-10 grid gap-6 lg:grid-cols-3 lg:gap-y-0">
        {t.plans.map((plan, i) => {
          const price = plans[i];
          const recommended = i === recommendedPlan;
          return (
            <li key={plan.name} className="flex lg:row-span-4 lg:grid lg:grid-rows-subgrid">
              <article
                className={`tile grid w-full content-start gap-y-6 p-7 transition-[border-color,translate] duration-300 hover:-translate-y-0.5 sm:p-9 md:max-lg:grid-cols-2 md:max-lg:gap-x-12 lg:row-span-4 lg:grid-rows-subgrid lg:p-7 xl:p-9 ${
                  recommended ? "border-bright! shadow-[0_0_70px_-12px_rgb(52_222_196/0.55)]!" : "hover:border-pale/30"
                }`}
                style={{ "--at": light[i] } as CSSProperties}
              >
                <div>
                  <div className="flex min-h-8 items-center justify-between gap-3">
                    <h3 className="font-display text-[1.5rem] leading-none">{plan.name}</h3>
                    {recommended && <span className="rounded-full bg-bright px-3 py-1 text-sm font-semibold text-navy">{t.recommended}</span>}
                  </div>
                  <p className="mt-3 text-haze">{plan.text}</p>
                </div>

                <div className="md:max-lg:col-start-1">
                  <p className="font-display text-[2.5rem] leading-none tracking-tight tabular-nums">
                    {euro(price.base + count * price.perDriver, locale)}
                  </p>
                  <p className="mt-3 text-[0.9375rem] text-haze">{n(t.perMonth)}</p>
                  <a href={demo} className={`btn mt-6 w-full ${recommended ? "btn-main" : "btn-glass"}`}>
                    {t.cta}
                  </a>
                </div>

                <dl className="border-t border-pale/15 text-[0.9375rem] tabular-nums md:max-lg:col-span-2 md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:gap-x-12">
                  {[
                    [t.base, euro(price.base, locale)],
                    [t.perDriver, euro(price.perDriver, locale)],
                    [t.credits, String(price.credits)],
                    [t.setup, euro(price.setup, locale)],
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-baseline justify-between gap-4 border-b border-pale/15 py-3">
                      <dt className="text-haze">{label}</dt>
                      <dd className="font-semibold whitespace-nowrap">{value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="md:max-lg:col-start-2 md:max-lg:row-span-2 md:max-lg:row-start-1">
                  <p className="text-[0.9375rem] font-semibold text-accent">{plan.listTitle}</p>
                  <ul role="list" className="mt-4 grid gap-3">
                    {plan.items.map((item) => (
                      <li key={item} className="flex gap-3 text-[0.9375rem] leading-snug">
                        <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" strokeWidth={3} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </>
  );
}
