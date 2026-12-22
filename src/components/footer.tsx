import { ArrowUp, ArrowUpRight, Cookie, Languages, LockKeyhole, Mail, Phone, ShieldCheck } from "lucide-react";
import { cacheLife } from "next/cache";
import { company } from "@/config/company";
import { otherLang, paths, type PageName } from "@/config/pages";
import { legalLinks, site } from "@/config/site";
import type { Content } from "@/content";
import { Logo } from "./logo";

const factIcons = [ShieldCheck, LockKeyhole, Cookie, Languages];
const languageNames = { nl: "Nederlands", en: "English" } as const;

/** The year for the copyright line, read once a day instead of on every visit. */
async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer({ content, page = "home" }: { content: Content; page?: PageName }) {
  const t = content.footer;
  const home = paths.home[content.lang];
  const legal = legalLinks[content.lang];
  const year = await currentYear();
  const link = "inline-flex min-h-11 items-center gap-2 text-haze transition-colors duration-150 hover:text-ink";
  const heading = "mb-3 text-[0.8125rem] font-semibold tracking-[0.12em] text-pale uppercase light:text-accent";

  return (
    <footer className="relative isolate overflow-hidden border-t border-pale/10 bg-sunk">
      {/* A line of light along the top edge, and its glow */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgb(52_222_196/0.75),transparent)]" />
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -z-10 h-80 w-[64rem] max-w-[160vw] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgb(20_184_166/0.26),transparent)]"
      />

      <div className="wrap">
        <div className="grid gap-14 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-20 lg:py-20">
          <div>
            <Logo on="auto" />
            <p className="mt-6 max-w-[38ch] leading-relaxed text-haze">{t.tagline}</p>

            <div className="glass mt-8 max-w-[26rem] rounded-2xl bg-panel/60 p-6">
              <p className="text-lg font-semibold">{t.contactTitle}</p>
              <p className="mt-1 text-[0.9375rem] text-haze">{t.contactText}</p>
              <ul role="list" className="mt-4 grid gap-1">
                <li>
                  <a className={`${link} text-ink`} href={`mailto:${site.contactEmail}`}>
                    <Mail aria-hidden className="size-[1.1rem] text-accent" />
                    <span className="sr-only">{t.email}: </span>
                    {site.contactEmail}
                  </a>
                </li>
                <li>
                  <a className={`${link} text-ink`} href={`tel:${site.contactPhone.replace(/[^+\d]/g, "")}`}>
                    <Phone aria-hidden className="size-[1.1rem] text-accent" />
                    <span className="sr-only">{t.phone}: </span>
                    {site.contactPhone}
                  </a>
                </li>
              </ul>
              <a href={`${home}#${content.sections.demo}`} className="btn btn-main mt-5">
                {content.common.demo}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:pt-3">
            <nav aria-label={t.product}>
              <p className={heading}>{t.product}</p>
              <ul role="list">
                {t.productLinks.map((item) => (
                  <li key={item.section}>
                    <a className={link} href={`${home}#${content.sections[item.section]}`}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label={t.help}>
              <p className={heading}>{t.help}</p>
              <ul role="list">
                <li>
                  <a className={link} href={`${home}#${content.sections.faq}`}>
                    {t.faq}
                  </a>
                </li>
                <li>
                  <a className={link} href={`${home}#${content.sections.demo}`}>
                    {content.common.demo}
                  </a>
                </li>
                <li>
                  <a className={link} href={site.loginUrl}>
                    {t.login}
                    <ArrowUpRight aria-hidden className="size-4" />
                    <span className="sr-only">({t.loginNote})</span>
                  </a>
                </li>
              </ul>
            </nav>
            <nav aria-label={t.legal}>
              <p className={heading}>{t.legal}</p>
              <ul role="list">
                <li>
                  <a className={link} href={legal.privacy}>
                    {t.privacy}
                  </a>
                </li>
                <li>
                  <a className={link} href={legal.terms}>
                    {t.terms}
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <ul role="list" className="grid gap-x-8 gap-y-4 border-t border-edge py-7 sm:grid-cols-2 lg:flex lg:justify-between">
          {t.facts.map((fact, i) => {
            const Icon = factIcons[i];
            return (
              <li key={fact} className="flex items-center gap-3 text-[0.9375rem]">
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-bright/25 bg-bright/10 text-accent">
                  <Icon aria-hidden className="size-[1.05rem]" />
                </span>
                {fact}
              </li>
            );
          })}
        </ul>

        <div className="flex flex-col gap-6 border-t border-edge py-7 text-[0.9375rem] text-haze lg:flex-row lg:items-start lg:justify-between lg:gap-12">
          <div className="max-w-[62ch]">
            <p>
              © {year} {company.name ?? "CargoAI"}. {t.rights}
              {company.kvk && (
                <>
                  {" "}
                  {t.kvk} {company.kvk}
                </>
              )}
            </p>
            <p className="mt-2 text-[0.875rem]">{t.independence}</p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-2">
            <nav aria-label={t.language}>
              <ul role="list" className="flex items-center gap-1 rounded-full border border-pale/15 p-1">
                {(["nl", "en"] as const).map((lang) =>
                  lang === content.lang ? (
                    <li key={lang}>
                      <span aria-current="page" className="inline-flex min-h-9 items-center rounded-full bg-ink/10 px-3.5 font-semibold text-ink">
                        {languageNames[lang]}
                      </span>
                    </li>
                  ) : (
                    <li key={lang}>
                      <a href={paths[page][otherLang(content.lang)]} hrefLang={lang} lang={lang} className="inline-flex min-h-9 items-center rounded-full px-3.5 hover:text-ink">
                        {languageNames[lang]}
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </nav>
            <a href="#" className={link}>
              <ArrowUp aria-hidden className="size-4" />
              {t.top}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
