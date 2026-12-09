import type { MetadataRoute } from "next";
import { company } from "@/data/site-content";

/** Homepage phase: only built routes are listed. Inner pages are added as they ship. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${company.url}/`, changeFrequency: "monthly", priority: 1 }];
}
