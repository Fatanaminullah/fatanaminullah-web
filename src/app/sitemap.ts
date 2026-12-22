import type { MetadataRoute } from "next";
import { buildPath, getBuild } from "@/content/build";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || "https://fatanaminullah.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    ...getBuild().capabilities.map((c) => ({
      url: `${siteUrl}${buildPath(c.slug)}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
