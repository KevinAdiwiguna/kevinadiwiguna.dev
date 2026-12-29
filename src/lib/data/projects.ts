import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { seedProjects, type TiptapDoc } from "@/lib/seed-data";

export type ProjectStatusValue = "DRAFT" | "PUBLISHED";

export type ProjectView = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: TiptapDoc;
  role: string;
  year: number;
  status: ProjectStatusValue;
  featured: boolean;
  order: number;
  liveUrl: string | null;
  repoUrl: string | null;
  thumbnailUrl: string | null;
  tech: string[];
  createdAt: Date;
  updatedAt: Date;
};

const fallbackProjects: ProjectView[] = seedProjects.map((project, index) => ({
  id: `seed-project-${index + 1}`,
  ...project,
  description: project.description as TiptapDoc,
  repoUrl: project.repoUrl,
  thumbnailUrl: null as string | null,
  createdAt: new Date(),
  updatedAt: new Date(),
}));

function toProjectView(project: {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: unknown;
  role: string;
  year: number;
  status: ProjectStatusValue;
  featured: boolean;
  order: number;
  liveUrl: string | null;
  repoUrl: string | null;
  thumbnailUrl: string | null;
  tech: string[];
  createdAt: Date;
  updatedAt: Date;
}): ProjectView {
  return {
    ...project,
    description: project.description as TiptapDoc,
  };
}

export async function getProjects(options?: {
  includeDrafts?: boolean;
  featuredOnly?: boolean;
}): Promise<ProjectView[]> {
  await connection();

  try {
    const projects = await prisma.project.findMany({
      where: {
        ...(options?.includeDrafts ? {} : { status: "PUBLISHED" }),
        ...(options?.featuredOnly ? { featured: true } : {}),
      },
      orderBy: [{ order: "asc" }, { year: "desc" }],
    });
    return projects.map((project) =>
      toProjectView({
        ...project,
        status: project.status as ProjectStatusValue,
      }),
    );
  } catch (error) {
    console.error("[data] getProjects failed, using seed fallback", error);
    return fallbackProjects
      .filter(
        (project) => options?.includeDrafts || project.status === "PUBLISHED",
      )
      .filter((project) => !options?.featuredOnly || project.featured);
  }
}

export async function getProjectBySlug(
  slug: string,
): Promise<ProjectView | null> {
  await connection();

  try {
    const project = await prisma.project.findUnique({ where: { slug } });
    if (!project) return null;
    return toProjectView({
      ...project,
      status: project.status as ProjectStatusValue,
    });
  } catch (error) {
    console.error("[data] getProjectBySlug failed, using seed fallback", error);
    return fallbackProjects.find((project) => project.slug === slug) ?? null;
  }
}

export async function getProjectSlugs(): Promise<string[]> {
  await connection();
  try {
    const projects = await prisma.project.findMany({
      where: { status: "PUBLISHED" },
      select: { slug: true },
    });
    return projects.map((project) => project.slug);
  } catch {
    return fallbackProjects.map((project) => project.slug);
  }
}
