import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { company, legalTextsChecked } from "@/config/company";
import { paths } from "@/config/pages";
import { site } from "@/config/site";
import type { Content } from "@/content";
import { legalTexts } from "@/content/legal";
import { addresses } from "@/lib/metadata";
import { Footer } from "./footer";
import { SiteHeader } from "./site-header";

type LegalName = "privacy" | "terms";

export function legalMetadata(content: Content, page: LegalName): Metadata {
  return {
    title: content.legalPages[page].title,
    alternates: addresses(content, page),
    robots: { index: legalTextsChecked },
  };
}

function Missing({ children }: { children: string }) {
  return <span className="inline-block rounded-full border border-dashed border-warn px-2.5 text-[0.9375rem] leading-relaxed text-warn">{children}</span>;
}

/** Fills {company}, {address}, {kvk} and {email} in a sentence; what is not known yet is shown as "to fill in". */
function fill(text: string, content: Content): ReactNode[] {
  const missing = content.legalPages.missing;
  return text.split(/(\{(?:company|address|kvk|email)\})/).map((part, i) => {
    switch (part) {
      case "{company}":
        return company.name ?? <Missing key={i}>{missing.company}</Missing>;
      case "{address}":
        return company.address ?? <Missing key={i}>{missing.address}</Missing>;
      case "{kvk}":
        return company.kvk ?? <Missing key={i}>{missing.kvk}</Missing>;
      case "{email}":
        return site.contactEmail ? (
          <a key={i} href={`mailto:${site.contactEmail}`} className="text-bright underline underline-offset-4">
            {site.contactEmail}
          </a>
        ) : (
          <Missing key={i}>{missing.email}</Missing>
        );
      default:
        return part;
    }
  });
}

/** The privacy statement or the terms, from src/content/legal. */
export function LegalPage({ content, page }: { content: Content; page: LegalName }) {
  const t = content.legalPages;
  const doc = legalTexts[content.lang][page];
  return (
    <>
      <SiteHeader content={content} page={page} />
      <main id="main" className="wrap section pt-40">
        <article className="max-w-[46rem]">
          <h1 className="text-[clamp(1.75rem,1rem+3vw,3rem)]">{t[page].title}</h1>
          <p className="mt-4 text-haze">
            {t.updated} {doc.updated}
          </p>

          {!legalTextsChecked && (
            <div role="note" className="mt-8 rounded-xl border-2 border-dashed border-warn p-6">
              <p className="font-semibold text-warn">{t.draftTitle}</p>
              <p className="mt-1">{t.draftText}</p>
            </div>
          )}

          <p className="lead mt-8">{fill(doc.intro, content)}</p>

          {doc.sections.map((section) => (
            <section key={section.heading} className="mt-11">
              <h2 className="font-sans text-[1.3125rem] leading-snug font-semibold tracking-normal">{section.heading}</h2>
              {section.blocks.map((block, i) =>
                typeof block === "string" ? (
                  <p key={i} className="mt-3 leading-relaxed text-haze">
                    {fill(block, content)}
                  </p>
                ) : (
                  <ul key={i} className="mt-3 grid list-disc gap-1.5 pl-5 leading-relaxed text-haze marker:text-bright">
                    {block.map((item) => (
                      <li key={item}>{fill(item, content)}</li>
                    ))}
                  </ul>
                ),
              )}
            </section>
          ))}

          <Link href={paths.home[content.lang]} className="mt-12 inline-flex min-h-11 items-center font-semibold text-bright underline underline-offset-4">
            {t.back}
          </Link>
        </article>
      </main>
      <Footer content={content} page={page} />
    </>
  );
}
