import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Live WordPress URLs all end with a slash (e.g. /about-us/) — keep them identical.
  trailingSlash: true,
  images: {
    // Source files are WebP; the optimizer only resizes them per device and keeps WebP.
    formats: ["image/webp"],
    // 60: dimmed hero background · 75: hero photo (LCP) · 85: default · 90: product photos.
    // A `quality` prop not in this list is coerced to the nearest value.
    qualities: [60, 75, 85, 90],
  },
  /**
   * WordPress-only URLs with no page of their own → permanent redirect home.
   * `/home-2/` is the old WordPress slug of the homepage itself.
   * `/our-service/` (empty, unlinked) is NOT redirected yet — pending client approval.
   */
  async redirects() {
    return ["/home-2/", "/feed/", "/comments/feed/"].map((source) => ({
      source,
      destination: "/",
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
