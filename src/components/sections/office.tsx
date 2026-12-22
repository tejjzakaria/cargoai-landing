import type { CSSProperties } from "react";
import type { Content } from "@/content";
import { CloseUp, Shot } from "../screens/shots";
import documents from "@/assets/screens/driver-documents.webp";
import drivers from "@/assets/screens/drivers.webp";
import fleet from "@/assets/screens/fleet.webp";
import week from "@/assets/screens/planning-week.webp";

const light = (at: string) => ({ "--at": at }) as CSSProperties;

function Points({ points }: { points: string[] }) {
  return (
    <ul className="mt-4 grid gap-2.5">
      {points.map((point) => (
        <li key={point} className="relative pl-6 text-haze before:absolute before:top-[0.5em] before:left-0 before:hex before:size-2.5 before:bg-bright">
          {point}
        </li>
      ))}
    </ul>
  );
}

export function Office({ content }: { content: Content }) {
  const t = content.office;
  const title = "text-2xl font-semibold lg:text-[1.75rem]";
  return (
    <section id={content.sections.office} className="section">
      <div className="wrap">
        <div className="grid gap-5 lg:grid-cols-[1.65fr_1fr] lg:items-end lg:gap-12">
          <h2 className="max-w-[22ch]">{t.title}</h2>
          <p className="lead max-w-[42ch] text-haze lg:text-[1.0625rem]">{t.lead}</p>
        </div>

        <div className="mt-12 grid gap-5 md:mt-16 lg:grid-cols-2">
          <div className="tile grid lg:col-span-2 lg:grid-cols-[4fr_8fr]" style={light("78% 100%")}>
            <div className="p-6 sm:p-9 lg:self-center lg:py-14 lg:pr-8 lg:pl-11">
              <h3 className={title}>{t.planning.title}</h3>
              <Points points={t.planning.points} />
            </div>
            <CloseUp
              src={week}
              alt={t.planning.alt}
              sizes="(min-width: 64rem) 1040px, 800px"
              width="w-[50rem] lg:w-[65rem]"
              className="ml-6 h-80 sm:ml-9 lg:mt-11 lg:ml-0 lg:h-[30rem]"
            />
          </div>

          <div className="tile flex flex-col" style={light("20% 100%")}>
            <div className="p-6 sm:p-9 lg:px-11 lg:pt-11">
              <h3 className={title}>{t.documents.title}</h3>
              <Points points={t.documents.points} />
            </div>
            <CloseUp
              src={drivers}
              alt={t.documents.alt}
              sizes="860px"
              width="w-[46rem] sm:w-[54rem]"
              className="mt-auto ml-6 h-[33rem] sm:ml-9 sm:h-[30rem] lg:ml-11 lg:h-[30rem]"
            >
              <div data-theme="dark" className="absolute right-5 bottom-5 w-[17.5rem] rounded-[1.1rem] border border-pale/30 bg-[#08222c] p-2 shadow-[0_2rem_4rem_-0.5rem_rgb(0_0_0/0.9),0_0_50px_-10px_rgb(52_222_196/0.6)] sm:right-8 sm:bottom-8 sm:w-[19rem] lg:max-xl:right-4 lg:max-xl:-bottom-8 lg:max-xl:w-[14.5rem]">
                <Shot src={documents} alt={t.documents.detailAlt} sizes="300px" className="w-full rounded-[0.6rem]" />
              </div>
            </CloseUp>
          </div>

          <div className="tile flex flex-col" style={light("90% 0%")}>
            <div className="p-6 sm:p-9 lg:px-11 lg:pt-11">
              <h3 className={title}>{t.fleet.title}</h3>
              <Points points={t.fleet.points} />
            </div>
            <CloseUp
              src={fleet}
              alt={t.fleet.alt}
              sizes="1050px"
              width="w-[56rem] sm:w-[66rem]"
              className="mt-auto ml-6 h-80 sm:ml-9 lg:ml-11 lg:h-[30rem]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
