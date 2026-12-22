"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import type { Lang } from "@/config/pages";
import type { Content } from "@/content";
import { Logo } from "./logo";
import { ThemeSwitch } from "./theme-switch";

type Sections = Content["sections"];

type Props = {
  lang: Lang;
  nav: Content["nav"];
  common: Content["common"];
  home: string;
  sections: Sections;
  otherPage: string;
  otherSections: Sections;
};

const languages: { lang: Lang; name: string }[] = [
  { lang: "nl", name: "Nederlands" },
  { lang: "en", name: "English" },
];

/** NL and EN side by side, the same switch as in CargoAI itself. */
function LanguageSwitch({ lang, label, sections, otherPage, otherSections }: { label: string } & Pick<Props, "lang" | "sections" | "otherPage" | "otherSections">) {
  // Opens the other language at the section you are reading.
  function keepPlace(event: MouseEvent<HTMLAnchorElement>) {
    const keys = Object.keys(sections) as (keyof Sections)[];
    const top = (key: keyof Sections) => document.getElementById(sections[key])?.getBoundingClientRect().top ?? Infinity;
    const passed = keys.filter((key) => top(key) < window.innerHeight / 2).sort((a, b) => top(b) - top(a));
    event.currentTarget.hash = passed.length > 0 ? otherSections[passed[0]] : "";
  }

  const item = "grid min-h-9 min-w-10 place-items-center rounded-full text-[0.875rem] font-semibold focus-visible:rounded-full";
  return (
    <nav aria-label={label} className="glass flex shrink-0 rounded-full p-[3px]">
      {languages.map((option) =>
        option.lang === lang ? (
          <span key={option.lang} aria-current="true" className={`${item} bg-ink/12`}>
            <span aria-hidden="true">{option.lang.toUpperCase()}</span>
            <span className="sr-only">{option.name}</span>
          </span>
        ) : (
          <a
            key={option.lang}
            href={otherPage}
            hrefLang={option.lang}
            lang={option.lang}
            onClick={keepPlace}
            className={`${item} text-haze transition-colors hover:bg-ink/8 hover:text-ink`}
          >
            <span aria-hidden="true">{option.lang.toUpperCase()}</span>
            <span className="sr-only">{option.name}</span>
          </a>
        ),
      )}
    </nav>
  );
}

export function Header({ lang, nav, common, home, sections, otherPage, otherSections }: Props) {
  const links = nav.links.map((link) => ({ label: link.label, href: `${home}#${sections[link.section]}` }));
  const demo = `${home}#${sections.demo}`;
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    // Close when the focus or a click lands outside the header, so the menu never covers what is in use.
    const onOutside = (event: Event) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("focusin", onOutside);
    document.addEventListener("pointerdown", onOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("focusin", onOutside);
      document.removeEventListener("pointerdown", onOutside);
    };
  }, [open]);

  return (
    <header ref={header} className="fixed inset-x-0 top-0 z-40">
      {/* Content fades out under the bar instead of meeting a hard edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-linear-to-b from-page via-page/75 to-transparent backdrop-blur-md [mask-image:linear-gradient(#000_55%,transparent)]"
      />
      <div className="wrap relative flex h-20 items-center gap-3 lg:h-[5.5rem] xl:grid xl:grid-cols-[1fr_auto_1fr]">
        <Link href={home} aria-label={common.home} className="mr-auto shrink-0" onClick={() => setOpen(false)}>
          <Logo on="auto" alt="" priority />
        </Link>

        <nav aria-label={nav.label} className="glass hidden rounded-full p-1 lg:block">
          <ul className="flex">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="flex min-h-11 items-center rounded-full px-3.5 text-[0.9375rem] xl:px-5 font-medium text-mist transition-colors hover:bg-ink/8 hover:text-ink focus-visible:rounded-full"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center justify-end gap-2 lg:ml-auto">
          <ThemeSwitch labels={nav.theme} variant="icon" className="max-sm:hidden" />
          <LanguageSwitch lang={lang} label={nav.language} sections={sections} otherPage={otherPage} otherSections={otherSections} />
          <Link href={demo} className="btn btn-main hidden min-h-11 px-5 py-2 text-[0.9375rem] sm:inline-flex">
            {common.demo}
          </Link>
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? nav.close : nav.open}
            onClick={() => setOpen(!open)}
            className="glass grid size-11 place-items-center rounded-full focus-visible:rounded-full lg:hidden"
          >
            {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label={nav.label}
        hidden={!open}
        className="absolute inset-x-3 top-[4.75rem] rounded-[1.75rem] border border-pale/20 bg-panel p-3 shadow-[0_30px_80px_var(--drop)] lg:hidden"
      >
        <ul>
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-14 items-center rounded-2xl px-4 text-lg font-medium hover:bg-ink/8"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <ThemeSwitch labels={nav.theme} variant="row" />
          </li>
          <li className="pt-3">
            <Link href={demo} onClick={() => setOpen(false)} className="btn btn-main w-full">
              {common.demo}
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
