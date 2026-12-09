import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Live WordPress URLs all end with a slash (e.g. /about-us/) — keep them identical.
  trailingSlash: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [70, 80],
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
