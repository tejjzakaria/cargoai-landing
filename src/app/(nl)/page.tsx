import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { nl } from "@/content/nl";
import { addresses } from "@/lib/metadata";

export const metadata: Metadata = { alternates: addresses(nl, "home") };

export default function Home() {
  return <HomePage content={nl} />;
}
