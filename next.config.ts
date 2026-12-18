import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  images: { qualities: [75, 90] },
  // Two languages means two root layouts, so the 404 page has to stand on its own (src/app/global-not-found.tsx).
  experimental: { globalNotFound: true },
  partialPrefetching: true,
  // opscargo.ai is the main address: opscargo.nl and the www versions forward to it, page and all.
  async redirects() {
    return ["opscargo.nl", "www.opscargo.nl", "www.opscargo.ai"].map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: "https://opscargo.ai/:path*",
      permanent: true,
    }));
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
