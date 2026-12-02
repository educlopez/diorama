import type { MetadataRoute } from "next";
import { DITHER_UPDATED } from "@/lib/dither-dates";
import { SITE } from "@/lib/site";

const PAGES: [path: string, priority: number][] = [["", 1], ["/svg", 0.8], ["/worlds", 0.8], ["/pixel", 0.8], ["/dither", 0.8], ["/docs", 0.7], ["/docs/worlds", 0.6], ["/docs/pixel", 0.6], ["/docs/dither", 0.6]];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(([path, priority]) => ({
    url: SITE + path,
    changeFrequency: "weekly",
    priority,
    ...(path === "/dither" || path === "/docs/dither" ? { lastModified: DITHER_UPDATED } : {}),
  }));
}
