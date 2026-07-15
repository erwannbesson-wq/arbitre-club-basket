import type { MetadataRoute } from "next";
import { themeSlugs } from "@/lib/data/themes";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://abitre-club.vercel.app";
  const staticRoutes = ["", "/formation", "/quizz", "/evaluation", "/espace-arbitre"].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const themeRoutes = themeSlugs.map((slug) => ({
    url: `${base}/formation/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...themeRoutes];
}
