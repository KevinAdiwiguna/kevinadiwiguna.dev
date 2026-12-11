import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { seedBlogs, type TiptapDoc } from "@/lib/seed-data";

export type BlogView = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: TiptapDoc;
  coverUrl: string | null;
  tags: string[];
  published: boolean;
  readingTime: number;
  publishedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

const fallbackBlogs: BlogView[] = seedBlogs.map((blog, index) => ({
  id: `seed-blog-${index + 1}`,
  ...blog,
  coverUrl: null as string | null,
  content: blog.content as TiptapDoc,
  createdAt: new Date(),
  updatedAt: new Date(),
}));

function toBlogView(blog: {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: unknown;
  coverUrl: string | null;
  tags: string[];
  published: boolean;
  publishedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}): BlogView {
  return {
    ...blog,
    content: blog.content as TiptapDoc,
    readingTime: estimateReadingTime(blog.content),
  };
}

export function estimateReadingTime(content: unknown): number {
  const text = JSON.stringify(content ?? "");
  const words = text.split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 220));
}

export async function getBlogs(options?: {
  includeDrafts?: boolean;
  limit?: number;
}): Promise<BlogView[]> {
  await connection();

  try {
    const blogs = await prisma.blogPost.findMany({
      where: options?.includeDrafts ? {} : { published: true },
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
      take: options?.limit,
    });
    return blogs.map(toBlogView);
  } catch (error) {
    console.error("[data] getBlogs failed, using seed fallback", error);
    const filtered = fallbackBlogs.filter(
      (blog) => options?.includeDrafts || blog.published,
    );
    return options?.limit ? filtered.slice(0, options.limit) : filtered;
  }
}

export async function getBlogBySlug(slug: string): Promise<BlogView | null> {
  await connection();

  try {
    const blog = await prisma.blogPost.findUnique({ where: { slug } });
    if (!blog) return null;
    return toBlogView(blog);
  } catch (error) {
    console.error("[data] getBlogBySlug failed, using seed fallback", error);
    return fallbackBlogs.find((blog) => blog.slug === slug) ?? null;
  }
}

export async function getBlogSlugs(): Promise<string[]> {
  await connection();
  try {
    const blogs = await prisma.blogPost.findMany({
      where: { published: true },
      select: { slug: true },
    });
    return blogs.map((blog) => blog.slug);
  } catch {
    return fallbackBlogs.map((blog) => blog.slug);
  }
}
