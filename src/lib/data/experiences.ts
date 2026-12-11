import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { seedExperiences } from "@/lib/seed-data";

export type ExperienceView = {
  id: string;
  company: string;
  role: string;
  location: string | null;
  startDate: Date;
  endDate: Date | null;
  current: boolean;
  description: string;
  highlights: string[];
  url: string | null;
  order: number;
};

const fallbackExperiences: ExperienceView[] = seedExperiences.map(
  (experience, index) => ({
    id: `seed-experience-${index + 1}`,
    ...experience,
  }),
);

export async function getExperiences(): Promise<ExperienceView[]> {
  await connection();

  try {
    const experiences = await prisma.experience.findMany({
      orderBy: [{ order: "asc" }, { startDate: "desc" }],
    });
    return experiences.map((experience) => ({
      id: experience.id,
      company: experience.company,
      role: experience.role,
      location: experience.location,
      startDate: experience.startDate,
      endDate: experience.endDate,
      current: experience.current,
      description: experience.description,
      highlights: experience.highlights,
      url: experience.url,
      order: experience.order,
    }));
  } catch (error) {
    console.error("[data] getExperiences failed, using seed fallback", error);
    return fallbackExperiences;
  }
}
