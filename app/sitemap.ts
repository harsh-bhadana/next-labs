import type { MetadataRoute } from "next";
import features from "@/features.json";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/the-rendering",
    "/performance-lab",
    "/interactive-ui-lab",
    "/routing-lab",
    "/i18n-edge-lab",
    "/devx-lab",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const specimenRoutes = features.map((feature) => ({
    url: `${BASE_URL}${feature.url.replace("{basepath}", "")}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...specimenRoutes];
}
