import type { MetadataRoute } from "next";
import { posts } from "@/data/posts";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { locales } from "@/lib/i18n";

function entries(
  path: string,
  priority: number,
  lastModified: Date,
  changeFrequency: "weekly" | "monthly",
): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((l) => [l, `${site.url}/${l}${path}`]));
  return locales.map((locale) => ({
    url: `${site.url}/${locale}${path}`,
    lastModified,
    changeFrequency,
    priority: locale === "en" ? priority : priority - 0.1,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...entries("", 1, now, "monthly"),
    ...entries("/blog", 0.8, now, "weekly"),
    ...projects.flatMap((project) => entries(`/projects/${project.slug}`, 0.8, now, "monthly")),
    ...posts.flatMap((post) =>
      entries(`/blog/${post.slug}`, 0.7, new Date(`${post.date}T00:00:00Z`), "monthly"),
    ),
  ];
}
