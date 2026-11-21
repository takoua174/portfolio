import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = profile.siteUrl || "http://localhost:3000";
  return [
    { url: base },
    ...projects.map((p) => ({ url: `${base}/projects/${p.slug}` })),
  ];
}
