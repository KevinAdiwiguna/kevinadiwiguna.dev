import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/content";
import { getBlogs } from "@/lib/data/blogs";
import { getProjects } from "@/lib/data/projects";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Pull the live CMS records so the sitemap always matches published content.
  const [projects, blogs] = await Promise.all([getProjects(), getBlogs()]);
  const base = siteConfig.url.replace(/\/$/, "");
  const now = new Date();

  return [
    {
      url: `${base}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${base}/projects`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${base}/blogs`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${base}/experience`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...projects.map((project) => ({
      url: `${base}/projects/${project.slug}`,
      lastModified: project.updatedAt ?? project.createdAt,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...blogs.map((blog) => ({
      url: `${base}/blogs/${blog.slug}`,
      lastModified: blog.updatedAt ?? blog.publishedAt ?? blog.createdAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
