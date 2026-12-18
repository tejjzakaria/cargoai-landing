import type { CSSProperties } from "react";
import type { Content } from "@/content";
import { PayCalculation } from "../screens/documents";
import { Picture } from "../screens/frames";
import { CloseUp } from "../screens/shots";
import payroll from "@/assets/screens/payroll.webp";

export function Pay({ content }: { content: Content }) {
  const t = content.pay;
  return (
    <section id={content.sections.pay} className="section pt-0">
      <div className="wrap">
        <div className="tile grid gap-12 p-6 pb-0 sm:p-9 sm:pb-0 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:p-14 lg:pb-0" style={{ "--at": "85% 60%" } as CSSProperties}>
          <div>
            <h2 className="max-w-[14ch] text-[clamp(1.6rem,1.1rem+2vw,2.75rem)]">{t.title}</h2>
            <p className="lead mt-5 max-w-[50ch] text-haze">{t.lead}</p>
            <ol className="relative mt-9 grid gap-7 before:absolute before:top-4 before:bottom-10 before:left-[1.0625rem] before:w-0.5 before:bg-linear-to-b before:from-bright before:to-bright/10">
              {t.steps.map((step, i) => (
                <li key={step.title} className="relative grid grid-cols-[2.25rem_1fr] gap-4">
                  <span aria-hidden="true" className="hex grid size-9 place-items-center bg-bright text-[0.9375rem] font-semibold text-navy">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{step.title}</h3>
                    <p className="text-haze">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <Picture alt={t.alt} className="settle -mx-3 self-center text-[0.8125rem] sm:mx-0 sm:text-[0.9375rem]">
            <PayCalculation t={content.screens.calc} />
          </Picture>
          <div className="grid gap-8 border-t border-pale/15 pt-10 lg:col-span-2 lg:grid-cols-[1fr_1.9fr] lg:gap-14">
            <div className="lg:py-10">
              <h3 className="text-2xl font-semibold">{t.payrollTitle}</h3>
              <p className="mt-3 max-w-[46ch] text-haze">{t.payroll}</p>
            </div>
            <CloseUp
              src={payroll}
              alt={t.payrollAlt}
              sizes="1000px"
              width="w-[48rem] lg:w-[62rem]"
              className="-mr-6 h-64 sm:-mr-9 lg:-mr-14 lg:h-[21rem]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
