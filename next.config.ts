import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Development only: lets phones and other machines on the local network load
  // the dev server by IP address. Without this their JavaScript is blocked and
  // nothing on the page is interactive.
  allowedDevOrigins: ["10.*.*.*", "192.168.*.*", "172.*.*.*"],
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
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
