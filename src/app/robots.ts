import type { MetadataRoute } from "next";
import { company } from "@/data/site-content";

/**
 * Search engines and AI answer engines are explicitly allowed (GEO/AEO):
 * being crawlable by them is what makes JB Brothers citable in AI answers.
 */
const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: aiCrawlers, allow: "/" },
    ],
    sitemap: `${company.url}/sitemap.xml`,
    host: company.url,
  };
}
