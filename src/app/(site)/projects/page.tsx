import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/layout/page-hero";
import { ProjectList } from "@/components/projects/project-list";
import { getProjects } from "@/lib/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected full-stack products, institutional portals, computer-vision systems, and software studio work by Kevin Adiwiguna.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        index="04"
        label="projects"
        title={
          <>
            All
            <br />
            projects.
          </>
        }
        description="A public archive of shipped work — institutional platforms, reservation systems, computer vision, and studio projects. Hover a row for a preview, open one for the full case study."
        meta={["full-stack", "institutional", "product", "oss"]}
      />
      <section className="container-site py-14 md:py-20">
        <Suspense
          fallback={
            <div className="h-96 animate-pulse rounded-sm border border-line bg-surface/40" />
          }
        >
          <ProjectsArchive />
        </Suspense>
      </section>
    </>
  );
}

async function ProjectsArchive() {
  const projects = await getProjects();
  return (
    <>
      <div className="mb-8 flex items-center justify-between border-b border-line pb-3 font-mono text-[0.58rem] tracking-[0.12em] text-muted uppercase">
        <span>$ ls ./projects --all</span>
        <span>{String(projects.length).padStart(2, "0")} entries</span>
      </div>
      <ProjectList projects={projects} />
    </>
  );
}
