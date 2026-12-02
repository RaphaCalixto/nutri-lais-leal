import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://laislealnutri.com.br",
      lastModified: new Date("2026-12-01T00:00:00Z"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
