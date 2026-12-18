import type { Content } from "@/content";
import { Light } from "../light";
import { PhoneShot } from "../screens/shots";
import check from "@/assets/screens/app-check.webp";
import today from "@/assets/screens/app-today.webp";

const screens = [today, check];

export function DriverApp({ content }: { content: Content }) {
  const t = content.app;
  return (
    <section id={content.sections.app} className="relative isolate overflow-hidden pt-[clamp(4rem,2rem+6vw,8rem)] pb-[clamp(4rem,2rem+5vw,7rem)]">
      <div className="wrap text-center">
        <h2 className="mx-auto max-w-[18ch]">{t.title}</h2>
        <p className="lead mx-auto mt-5 max-w-[54ch] text-haze">{t.lead}</p>
      </div>

      <div className="relative">
        <Light mode="horizon" line={0.42} className="-top-28 -z-10 max-sm:bottom-auto max-sm:h-[46rem]" />
        {/* The two phones stand side by side in the light, their text on the outside. */}
        <div className="mx-auto grid max-w-[80rem] gap-x-10 gap-y-16 px-5 pt-14 pb-16 sm:grid-cols-2 md:px-10 lg:pt-20 lg:pb-24">
          {t.phones.map((phone, i) => (
            <div
              key={phone.title}
              className={`flex flex-col items-center gap-8 lg:gap-12 ${i === 0 ? "lg:flex-row-reverse lg:items-start" : "lg:flex-row lg:items-start lg:pt-14 xl:pt-24"}`}
            >
              <div className="settle text-[0.875rem] md:text-[0.9375rem] lg:max-xl:text-[0.8125rem]">
                <PhoneShot src={screens[i]} alt={phone.alt} sizes="300px" />
              </div>
              <div className={`max-w-[19rem] max-lg:text-center lg:max-w-[16rem] ${i === 0 ? "lg:pt-2 lg:text-right xl:pt-16" : "xl:pt-4"}`}>
                <h3 className="text-2xl font-semibold lg:text-[1.75rem]">{phone.title}</h3>
                <p className="mt-2 text-[#cfe0e3]">{phone.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="wrap">
        <div className="glass grid gap-9 rounded-[1.75rem] p-6 sm:p-9 lg:grid-cols-2 lg:gap-14 lg:p-11">
          <div>
            <h3 className="text-xl font-semibold">{t.moreTitle}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {t.more.map((item) => (
                <li key={item} className="rounded-full border border-pale/20 bg-page/60 px-4 py-1.5 text-[0.9375rem]">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold">{t.leadersTitle}</h3>
            <p className="mt-3 max-w-[56ch] text-haze">{t.leaders}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
