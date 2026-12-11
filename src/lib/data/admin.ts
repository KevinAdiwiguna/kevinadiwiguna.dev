import { connection } from "next/server";
import { prisma } from "@/lib/prisma";

export async function getDashboardStats() {
  await connection();
  const [projects, publishedProjects, blogs, publishedBlogs, messages, unread] =
    await Promise.all([
      prisma.project.count(),
      prisma.project.count({ where: { status: "PUBLISHED" } }),
      prisma.blogPost.count(),
      prisma.blogPost.count({ where: { published: true } }),
      prisma.message.count(),
      prisma.message.count({ where: { read: false } }),
    ]);

  return {
    projects,
    publishedProjects,
    blogs,
    publishedBlogs,
    messages,
    unread,
  };
}

export async function getAdminProjects() {
  await connection();
  return prisma.project.findMany({
    orderBy: [{ order: "asc" }, { updatedAt: "desc" }],
  });
}

export async function getAdminProject(id: string) {
  await connection();
  return prisma.project.findUnique({ where: { id } });
}

export async function getAdminBlogs() {
  await connection();
  return prisma.blogPost.findMany({
    orderBy: [{ publishedAt: "desc" }, { updatedAt: "desc" }],
  });
}

export async function getAdminBlog(id: string) {
  await connection();
  return prisma.blogPost.findUnique({ where: { id } });
}

export async function getAdminExperiences() {
  await connection();
  return prisma.experience.findMany({
    orderBy: [{ order: "asc" }, { startDate: "desc" }],
  });
}

export async function getAdminExperience(id: string) {
  await connection();
  return prisma.experience.findUnique({ where: { id } });
}

export async function getAdminMessages() {
  await connection();
  return prisma.message.findMany({ orderBy: { createdAt: "desc" } });
}

export async function getRecentMessages(limit = 4) {
  await connection();
  return prisma.message.findMany({
    orderBy: { createdAt: "desc" },
    take: limit,
  });
}
