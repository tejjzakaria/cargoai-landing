import type { Content } from "@/content";
import { legalLinks, site } from "@/config/site";
import { Logo } from "./logo";

/** Something the owner still has to supply. Meant to stand out. */
function Missing({ children }: { children: string }) {
  return <span className="my-1.5 inline-block rounded-full border border-dashed border-warn px-3.5 py-1 text-[0.9375rem] text-warn">{children}</span>;
}

export function Footer({ content }: { content: Content }) {
  const t = content.footer;
  const legal = legalLinks[content.lang];
  const link = "inline-flex min-h-11 items-center underline-offset-4 hover:underline";
  const label = "mb-2 font-semibold";

  return (
    <footer className="relative">
      <div className="wrap">
        <div className="grid gap-x-8 gap-y-8 py-16 sm:grid-cols-3 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="sm:col-span-3 lg:col-span-1">
            <Logo on="dark" />
          </div>
          <div>
            <p className={label}>{t.contact}</p>
            <ul className="text-haze">
              <li>
                {site.contactEmail ? (
                  <a className={link} href={`mailto:${site.contactEmail}`}>
                    {site.contactEmail}
                  </a>
                ) : (
                  <Missing>{t.emailMissing}</Missing>
                )}
              </li>
              <li>
                {site.contactPhone ? (
                  <a className={link} href={`tel:${site.contactPhone.replace(/[^+\d]/g, "")}`}>
                    {site.contactPhone}
                  </a>
                ) : (
                  <Missing>{t.phoneMissing}</Missing>
                )}
              </li>
            </ul>
          </div>
          <div>
            <p className={label}>{t.legal}</p>
            <ul className="text-haze">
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
          </div>
          <div>
            <p className={label}>{t.product}</p>
            <ul className="text-haze">
              <li>
                {site.loginUrl ? (
                  <a className={link} href={site.loginUrl}>
                    {t.login}
                  </a>
                ) : (
                  <Missing>{t.loginMissing}</Missing>
                )}
              </li>
            </ul>
          </div>
        </div>
        <p className="border-t border-edge py-6 text-[0.9375rem] text-haze">{t.independence}</p>
      </div>
    </footer>
  );
}
