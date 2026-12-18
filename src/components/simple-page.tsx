import Link from "next/link";
import { paths, type PageName } from "@/config/pages";
import type { Content } from "@/content";
import { Footer } from "./footer";
import { SiteHeader } from "./site-header";

/** A bare text page. With `placeholder` the text is marked as still to be written. */
export function SimplePage({
  content,
  page = "home",
  title,
  text,
  placeholder = false,
}: {
  content: Content;
  page?: PageName;
  title: string;
  text: string;
  placeholder?: boolean;
}) {
  const t = content.legalPages;
  return (
    <>
      <SiteHeader content={content} page={page} />
      <main id="main" className="wrap section min-h-[70svh] pt-40">
        <h1 className="text-[clamp(1.6rem,1rem+3vw,2.75rem)]">{title}</h1>
        {placeholder ? (
          <div className="mt-8 max-w-[42rem] rounded-xl border-2 border-dashed border-warn p-6">
            <p className="font-semibold">{t.placeholderLabel}</p>
            <p className="mt-1">{text}</p>
          </div>
        ) : (
          <p className="lead mt-6 text-haze">{text}</p>
        )}
        <Link href={paths.home[content.lang]} className="mt-8 inline-flex min-h-11 items-center font-semibold text-bright underline underline-offset-4">
          {t.back}
        </Link>
      </main>
      <Footer content={content} />
    </>
  );
}
