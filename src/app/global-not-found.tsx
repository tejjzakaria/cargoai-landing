import type { Metadata } from "next";
import { Logo } from "@/components/logo";
import { themeScript } from "@/components/theme-switch";
import { paths } from "@/config/pages";
import { contents } from "@/content";
import { fonts } from "@/lib/fonts";
import "./globals.css";

const { nl, en } = contents;

export const metadata: Metadata = { title: `${nl.notFound.title} | CargoAI`, description: nl.notFound.text };

/** An unknown address does not tell which language someone reads, so this page has both. */
export default function GlobalNotFound() {
  return (
    <html lang="nl" className={`${fonts} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <main className="wrap flex min-h-svh flex-col justify-center gap-12 py-16">
          <div>
            <Logo on="auto" priority />
          </div>
          <div className="grid gap-12 md:grid-cols-2">
            {[nl, en].map((content, i) => {
              const Title = i === 0 ? "h1" : "h2";
              return (
                <div key={content.lang} lang={content.lang}>
                  <Title className="text-[clamp(1.5rem,1rem+2vw,2.25rem)] leading-tight">{content.notFound.title}</Title>
                  <p className="lead mt-5 text-haze">{content.notFound.text}</p>
                  <a href={paths.home[content.lang]} className="btn btn-main mt-8">
                    {content.legalPages.back}
                  </a>
                </div>
              );
            })}
          </div>
        </main>
      </body>
    </html>
  );
}
