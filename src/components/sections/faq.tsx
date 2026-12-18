import { Plus } from "lucide-react";
import type { Content } from "@/content";

export function Faq({ content }: { content: Content }) {
  const t = content.faq;
  return (
    <section id={content.sections.faq} className="section">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <h2 className="max-w-[12ch] text-[clamp(1.6rem,1.1rem+2vw,2.75rem)] lg:sticky lg:top-32 lg:self-start">{t.title}</h2>
        <div className="grid gap-3">
          {t.items.map((item, i) => (
            <details
              key={item.q}
              open={i === 0}
              className="glass group rounded-[1.5rem] transition-colors open:border-bright/35 open:bg-[linear-gradient(180deg,rgb(20_184_166/0.2),rgb(20_184_166/0.05))]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 rounded-[1.5rem] py-4 pr-4 pl-6 text-lg leading-snug font-semibold focus-visible:rounded-[1.5rem] [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-pale/20 bg-page/50 text-bright group-hover:border-bright">
                  <Plus aria-hidden className="size-5 transition-transform duration-200 group-open:rotate-45" />
                </span>
              </summary>
              <p className="max-w-[64ch] px-6 pb-6 text-[#cfe0e3]">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
