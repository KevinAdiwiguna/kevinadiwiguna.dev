import "dotenv/config";
import type { Prisma } from "../src/generated/prisma/client";
import { auth } from "../src/lib/auth";
import { prisma } from "../src/lib/prisma";
import { seedBlogs, seedExperiences, seedProjects } from "../src/lib/seed-data";

async function seedAdmin() {
  const email = process.env.SEED_ADMIN_EMAIL ?? "admin@kevinadiwiguna.dev";
  const password = process.env.SEED_ADMIN_PASSWORD ?? "ChangeMe123!";
  const name = process.env.SEED_ADMIN_NAME ?? "Kevin Adiwiguna";

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    console.log(`✓ admin already exists: ${email}`);
    return;
  }

  await auth.api.signUpEmail({
    body: { email, password, name },
  });

  console.log(`✓ created admin: ${email}`);
}

async function seedProjectData() {
  for (const project of seedProjects) {
    const { description, ...rest } = project;
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: { ...rest, description: description as Prisma.InputJsonValue },
      create: { ...rest, description: description as Prisma.InputJsonValue },
    });
  }
  console.log(`✓ projects: ${seedProjects.length}`);
}

async function seedBlogData() {
  for (const blog of seedBlogs) {
    const { content, ...rest } = blog;
    await prisma.blogPost.upsert({
      where: { slug: blog.slug },
      update: { ...rest, content: content as Prisma.InputJsonValue },
      create: { ...rest, content: content as Prisma.InputJsonValue },
    });
  }
  console.log(`✓ blogs: ${seedBlogs.length}`);
}

async function seedExperienceData() {
  for (const [index, experience] of seedExperiences.entries()) {
    const id = `seed-experience-${index + 1}`;
    await prisma.experience.upsert({
      where: { id },
      update: experience,
      create: { id, ...experience },
    });
  }
  console.log(`✓ experiences: ${seedExperiences.length}`);
}

async function seedMessages() {
  const count = await prisma.message.count();
  if (count > 0) {
    console.log("✓ messages already present");
    return;
  }

  await prisma.message.createMany({
    data: [
      {
        name: "Rizky Pratama",
        email: "rizky@example.com",
        message:
          "Halo Kevin, kami sedang membangun portal layanan kampus dan tertarik mendiskusikan arsitektur Next.js + PostgreSQL. Apakah bisa dijadwalkan minggu depan?",
      },
      {
        name: "Nadia Putri",
        email: "nadia@example.com",
        message:
          "The scrollytelling on your portfolio is excellent. Would you be open to a freelance engagement for a product launch site?",
        read: true,
      },
    ],
  });
  console.log("✓ seeded demo messages");
}

async function main() {
  console.log("→ seeding kevinadiwiguna.dev");
  await seedAdmin();
  await seedProjectData();
  await seedBlogData();
  await seedExperienceData();
  await seedMessages();
  console.log("✔ seed complete");
}

main()
  .catch((error) => {
    console.error("✗ seed failed", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
