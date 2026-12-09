import type { MetadataRoute } from "next";
import { company } from "@/data/site-content";
import { builtRoutes } from "@/lib/routes";

/** Lists only routes that exist (see lib/routes.ts) — grows as pages ship. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [...builtRoutes].map((path) => ({
    url: `${company.url}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
