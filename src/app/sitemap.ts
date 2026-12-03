import type { MetadataRoute } from "next";
import { config } from "@/data/config";

const routes = [
  { path: "", priority: 1 },
  { path: "about", priority: 0.9 },
  { path: "projects", priority: 0.8 },
  { path: "resume", priority: 0.7 },
  { path: "terminal", priority: 0.5 },
  { path: "privacy", priority: 0.3 },
  { path: "cookies", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = config.site.replace(/\/$/, "");
  return routes.map(({ path, priority }) => ({
    url: `${base}/${path}`,
    changeFrequency: "monthly",
    priority,
  }));
}
