import { extraCredit } from "@/config/prices";
import type { Content } from "@/content";
import { euro } from "@/lib/euro";
import { PlanCards } from "./plan-cards";

export function Pricing({ content }: { content: Content }) {
  const t = content.pricing;
  return (
    <section id={content.sections.pricing} className="section">
      <div className="wrap">
        <div className="text-center">
          <h2 className="mx-auto max-w-[20ch]">{t.title}</h2>
          <p className="lead mx-auto mt-5 max-w-[46ch] text-balance text-haze">{t.lead}</p>
        </div>

        <div className="relative mt-10 md:mt-12">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-24 h-[36rem] bg-[radial-gradient(45%_50%_at_50%_50%,rgb(20_184_166/0.34),transparent)]"
          />
          <PlanCards t={t} locale={content.locale} demo={`#${content.sections.demo}`} />

          <div className="relative mt-14">
            <h3 className="text-[1.375rem] leading-snug font-semibold">{t.rulesTitle}</h3>
            <dl className="mt-6 grid gap-x-10 gap-y-8 border-t border-pale/20 pt-7 sm:grid-cols-2 lg:grid-cols-4">
              {t.rules.map((rule) => (
                <div key={rule.title}>
                  <dt className="font-semibold">{rule.title}</dt>
                  <dd className="mt-2 text-[0.9375rem] text-haze">{rule.text.replace("{credit}", euro(extraCredit, content.locale))}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-[0.9375rem] text-haze">{t.vatNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
