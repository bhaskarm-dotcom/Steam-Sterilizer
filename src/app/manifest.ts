import type { MetadataRoute } from "next";
import { company } from "@/data/site-content";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: company.siteTitle,
    short_name: company.name,
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#110e2b",
    icons: [
      { src: "/images/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/images/brand/jb-icon.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
