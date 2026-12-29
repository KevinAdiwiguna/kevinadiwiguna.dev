import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { fallbackArticles, fallbackProjects } from "../lib/content/fallback";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL ?? "" });
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.profile.upsert({
    where: { id: "profile" },
    update: {},
    create: {
      id: "profile",
      name: "Ida Bagus Kevin Adiwiguna",
      title: "Full-Stack Developer",
      bio: "Building high-performance, futuristic web applications with Next.js, TypeScript, and clean architecture.",
      location: "Mataram, Lombok, Indonesia",
      email: "me@kevinadiwiguna.dev",
      github: "https://github.com/KevinAdiwiguna",
      website: "https://www.kevinadiwiguna.dev",
    },
  });

  const techNames = new Set<string>([
    "TypeScript",
    "JavaScript",
    "Python",
    "Go",
    "React",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "Prisma",
    "Docker",
  ]);
  for (const project of fallbackProjects) {
    for (const tech of project.tech) techNames.add(tech);
  }

  const techIds = new Map<string, string>();
  for (const name of techNames) {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const tech = await prisma.technology.upsert({
      where: { slug },
      update: {},
      create: { name, slug },
    });
    techIds.set(name, tech.id);
  }

  const projectCategoryNames = [...new Set(fallbackProjects.map((p) => p.category))];
  const categoryIds = new Map<string, string>();
  for (const name of projectCategoryNames) {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const category = await prisma.category.upsert({
      where: { slug },
      update: {},
      create: { name, slug },
    });
    categoryIds.set(name, category.id);
  }

  for (const project of fallbackProjects) {
    const record = await prisma.project.upsert({
      where: { slug: project.slug },
      update: {
        title: project.title,
        description: project.description,
        content: project.content,
        status: "published",
        featured: true,
        publishedAt: new Date(`${project.year}-01-15T00:00:00.000Z`),
        categoryId: categoryIds.get(project.category) ?? null,
      },
      create: {
        title: project.title,
        slug: project.slug,
        description: project.description,
        content: project.content,
        status: "published",
        featured: true,
        publishedAt: new Date(`${project.year}-01-15T00:00:00.000Z`),
        categoryId: categoryIds.get(project.category) ?? null,
      },
    });

    for (const tech of project.tech) {
      const technologyId = techIds.get(tech);
      if (!technologyId) continue;
      await prisma.projectTechnology.upsert({
        where: {
          projectId_technologyId: { projectId: record.id, technologyId },
        },
        update: {},
        create: { projectId: record.id, technologyId },
      });
    }
  }

  for (const article of fallbackArticles) {
    const categoryName = article.category;
    const slug = categoryName.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const category = await prisma.category.upsert({
      where: { slug },
      update: {},
      create: { name: categoryName, slug },
    });

    const year = Number(article.date) || new Date().getFullYear();
    await prisma.blogPost.upsert({
      where: { slug: article.slug },
      update: {
        title: article.title,
        excerpt: article.excerpt,
        content: article.content,
        status: "published",
        readingTime: article.readingTime,
        publishedAt: new Date(`${year}-02-01T00:00:00.000Z`),
        categoryId: category.id,
      },
      create: {
        title: article.title,
        slug: article.slug,
        excerpt: article.excerpt,
        content: article.content,
        status: "published",
        readingTime: article.readingTime,
        publishedAt: new Date(`${year}-02-01T00:00:00.000Z`),
        categoryId: category.id,
      },
    });
  }

  console.log("Seed complete");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
