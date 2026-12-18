import { Check } from "lucide-react";
import type { Content } from "@/content";
import { DemoForm } from "../demo-form";
import { Light } from "../light";

export function Demo({ content }: { content: Content }) {
  const t = content.demo;
  return (
    <section id={content.sections.demo} className="section isolate overflow-hidden">
      <Light mode="curtain" className="-z-10" />
      <div className="wrap">
        <div className="text-center">
          <h2 className="text-[clamp(2rem,1.2rem+3.4vw,4rem)]">{t.title}</h2>
          <p className="lead mx-auto mt-5 max-w-[42ch] text-[#e0eeee]">{t.lead}</p>
        </div>
        <div className="mx-auto mt-12 grid max-w-[66rem] overflow-hidden rounded-[2rem] border border-pale/25 bg-[#061a23] shadow-[0_40px_120px_rgb(0_0_0/0.7),0_0_0_10px_rgb(169_247_234/0.07)] lg:grid-cols-[1fr_1.9fr]">
          <div className="bg-[radial-gradient(120%_70%_at_0%_100%,rgb(20_184_166/0.42),transparent)] p-6 max-lg:border-b sm:p-9 lg:border-r lg:p-11 border-pale/15">
            <h3 className="text-xl font-semibold">{t.agendaTitle}</h3>
            <ul className="mt-5 grid gap-4 text-[#dcebec]">
              {t.agenda.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check aria-hidden className="mt-1 size-5 shrink-0 text-bright" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <DemoForm t={t} lang={content.lang} />
        </div>
      </div>
    </section>
  );
}
