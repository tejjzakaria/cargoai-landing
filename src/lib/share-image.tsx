import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { Content } from "@/content";

export const shareSize = { width: 1200, height: 630 };

const root = process.cwd();
const [logo, display, text] = await Promise.all([
  readFile(join(root, "public/brand/logo-for-dark-backgrounds.svg"), "base64"),
  readFile(join(root, "src/assets/fonts/unbounded-latin-600-normal.woff")),
  readFile(join(root, "src/assets/fonts/inter-latin-500-normal.woff")),
]);

/* The curtain of light from the top of the page, as strips that are brightest halfway to the sides */
const strips = Array.from({ length: 20 }, (_, i) => {
  const side = Math.abs((i + 0.5) / 10 - 1);
  return { light: Math.exp(-((side - 0.72) ** 2) / 0.07), top: 78 - side * 62 };
});

/** The picture that shows when someone shares the link. */
export function shareImage(content: Content) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#030C12",
          position: "relative",
          color: "#fff",
          padding: "64px 72px 68px",
        }}
      >
        <div style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, display: "flex" }}>
          {strips.map(({ light, top }, i) => (
            <div
              key={i}
              style={{
                width: 60,
                height: 630,
                opacity: 0.16 + light * 0.5,
                background: `linear-gradient(180deg, rgba(3,12,18,0) ${top}%, #14B8A6 ${top + (100 - top) * 0.6}%, #043C5D 100%)`,
              }}
            />
          ))}
        </div>
        {/* eslint-disable-next-line jsx-a11y/alt-text, @next/next/no-img-element */}
        <img src={`data:image/svg+xml;base64,${logo}`} width={305} height={90} style={{ marginLeft: -12 }} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontFamily: "Unbounded", fontSize: 62, lineHeight: 1.15, letterSpacing: -1.5 }}>
            {content.hero.title}
          </div>
          <div style={{ fontFamily: "Inter", fontSize: 30, marginTop: 32, color: "#34DEC4" }}>
            {content.meta.shareLine}
          </div>
        </div>
      </div>
    ),
    {
      ...shareSize,
      fonts: [
        { name: "Unbounded", data: display, weight: 600 },
        { name: "Inter", data: text, weight: 500 },
      ],
    },
  );
}
