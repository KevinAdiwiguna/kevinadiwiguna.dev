import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { prisma } from "@/lib/db";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { PageIntro } from "@/components/layout/page-intro";
import { ProjectPreview } from "@/components/projects/project-preview";
import { Reveal } from "@/components/ui/reveal";
import { fallbackProjects } from "@/lib/content/fallback";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected projects and case studies by Ida Bagus Kevin Adiwiguna — full-stack platforms, computer vision, and business software.",
};

type ProjectCard = {
  slug: string;
  index: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  year: string;
  tone: "light" | "dark" | "blue";
};

type DbProjectRow = {
  slug: string;
  title: string;
  description: string;
  publishedAt: Date | null;
  createdAt: Date;
};

export default async function WorkPage() {
  let dbProjects: DbProjectRow[] = [];
  try {
    const rows: DbProjectRow[] = await prisma.project.findMany({
      where: { status: "published" },
      orderBy: { createdAt: "desc" },
      select: { slug: true, title: true, description: true, publishedAt: true, createdAt: true },
    });
    dbProjects = rows;
  } catch {
    dbProjects = [];
  }

  const projects: ProjectCard[] =
    dbProjects.length > 0
      ? dbProjects.map((p: DbProjectRow, i: number) => ({
          slug: p.slug,
          index: String(i + 1).padStart(2, "0"),
          title: p.title,
          category: "Project",
          description: p.description,
          tech: [],
          year: String((p.publishedAt ?? p.createdAt).getFullYear()),
          tone: (["light", "dark", "blue"] as const)[i % 3],
        }))
      : fallbackProjects;

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">
        <PageIntro
          index="01"
          label="Work"
          title={
            <>
              Selected <span className="font-serif-italic">projects.</span>
            </>
          }
          description="A collection of shipped products and systems — from real-time computer vision to enterprise platforms."
        />

        <section className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 md:py-20">
          <div className="grid gap-10 md:grid-cols-2 md:gap-x-8 md:gap-y-14">
            {projects.map((p) => (
              <Reveal key={p.slug} className="h-full">
                <Link
                  href={`/work/${p.slug}`}
                  className="group flex h-full flex-col"
                  aria-label={`${p.title} case study`}
                >
                  <ProjectPreview
                    index={p.index}
                    title={p.title}
                    category={p.category}
                    year={p.year}
                    tone={p.tone}
                    className="transition-transform duration-500 group-hover:-translate-y-1"
                  />

                  <div className="mt-6 flex flex-1 flex-col">
                    <p className="eyebrow">
                      <span className="eyebrow-index">{p.index}</span>
                      <span aria-hidden="true">/</span>
                      <span>{p.category}</span>
                    </p>
                    <h2 className="mt-3 text-xl font-medium leading-snug tracking-[-0.02em] transition-colors group-hover:text-primary sm:text-2xl">
                      {p.title}
                    </h2>
                    <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted-foreground">
                      {p.description}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors group-hover:text-primary">
                      View case study
                      <span className="grid h-7 w-7 place-items-center rounded-full border border-border transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
