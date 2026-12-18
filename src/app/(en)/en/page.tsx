import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { en } from "@/content/en";
import { addresses } from "@/lib/metadata";

export const metadata: Metadata = { alternates: addresses(en, "home") };

export default function Home() {
  return <HomePage content={en} />;
}
