import { Inter, Unbounded } from "next/font/google";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const unbounded = Unbounded({ variable: "--font-unbounded", subsets: ["latin"], display: "swap" });

export const fonts = `${inter.variable} ${unbounded.variable}`;
