import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/layout/page-hero";
import { ProjectList } from "@/components/projects/project-list";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/lib/content";
import { getProjects } from "@/lib/data/projects";
import { collectionPageJsonLd, socialMeta } from "@/lib/seo";

const description =
  "Selected full-stack products, institutional portals, computer-vision systems, and software studio work by Kevin Adiwiguna.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  ...socialMeta({
    title: `Projects — ${siteConfig.shortName}`,
    description,
    path: "/projects",
  }),
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        index="04"
        label="Projects"
        title={
          <>
            All <span className="font-serif-italic text-accent">projects.</span>
          </>
        }
        description="A public archive of shipped work — institutional platforms, reservation systems, computer vision, and studio projects. Hover a row for a preview, open one for the full case study."
        meta={["Full-stack", "Institutional", "Product", "OSS"]}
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
      <JsonLd
        data={collectionPageJsonLd({
          name: "Projects",
          description,
          path: "/projects",
          items: projects.map((project) => ({
            name: project.title,
            path: `/projects/${project.slug}`,
          })),
        })}
      />
      <div className="mb-8 flex items-center justify-between border-b border-line pb-4 font-mono text-[0.62rem] tracking-[0.12em] text-muted uppercase">
        <span>All work</span>
        <span>{String(projects.length).padStart(2, "0")} entries</span>
      </div>
      <ProjectList projects={projects} />
    </>
  );
}
