import type { Content } from "@/content";
import { Footer } from "./footer";
import { Ai } from "./sections/ai";
import { Carriers } from "./sections/carriers";
import { Day } from "./sections/day";
import { Demo } from "./sections/demo";
import { DriverApp } from "./sections/driver-app";
import { Faq } from "./sections/faq";
import { Hero } from "./sections/hero";
import { Office } from "./sections/office";
import { Pay } from "./sections/pay";
import { Pricing } from "./sections/pricing";
import { Problem } from "./sections/problem";
import { Security } from "./sections/security";
import { SiteHeader } from "./site-header";

export function HomePage({ content }: { content: Content }) {
  return (
    <>
      <SiteHeader content={content} page="home" />
      <main id="main">
        <Hero content={content} />
        <Carriers content={content} />
        <Problem content={content} />
        <Day content={content} />
        <Office content={content} />
        <DriverApp content={content} />
        <Ai content={content} />
        <Pay content={content} />
        <Security content={content} />
        <Pricing content={content} />
        <Faq content={content} />
        <Demo content={content} />
      </main>
      <Footer content={content} />
    </>
  );
}
