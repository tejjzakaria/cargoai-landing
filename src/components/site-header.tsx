import { otherLang, paths, type PageName } from "@/config/pages";
import { contents, type Content } from "@/content";
import { Header } from "./header";

/** Gives the header only the words it needs, plus the address of this page in the other language. */
export function SiteHeader({ content, page }: { content: Content; page: PageName }) {
  const { lang, nav, common, sections } = content;
  const other = otherLang(lang);
  return (
    <Header
      lang={lang}
      nav={nav}
      common={common}
      home={paths.home[lang]}
      sections={sections}
      otherPage={paths[page][other]}
      otherSections={contents[other].sections}
    />
  );
}
