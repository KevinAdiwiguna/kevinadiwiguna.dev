import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { BlogList } from "@/components/blog/blog-list";
import { SectionHeading } from "@/components/layout/section-heading";
import { ProjectList } from "@/components/projects/project-list";
import { ContactTerminal } from "@/components/sections/contact-terminal";
import { ContributionGraph } from "@/components/sections/contribution-graph";
import { ExperienceTimeline } from "@/components/sections/experience-timeline";
import { Hero } from "@/components/sections/hero";
import { TechStack } from "@/components/sections/tech-stack";
import { buildContributionGraph, siteConfig } from "@/lib/content";
import { getBlogs } from "@/lib/data/blogs";
import { getExperiences } from "@/lib/data/experiences";
import { getProjects } from "@/lib/data/projects";
import { socialMeta } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} — ${siteConfig.role}` },
  ...socialMeta({
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.bio,
    path: "/",
    type: "website",
  }),
};

export default function HomePage() {
  return (
    <>
      <Hero />

      <Section
        id="graph"
        index="01"
        command="Activity"
        title={
          <>
            Contribution{" "}
            <span className="font-serif-italic text-accent">graph.</span>
          </>
        }
        description="A year of commits, reviews, and late-night refactors. Each square is a day shipped — hover to inspect the log."
      >
        <Suspense fallback={<PanelSkeleton rows={2} />}>
          <GraphSection />
        </Suspense>
      </Section>

      <Section
        id="tech"
        index="02"
        command="Expertise"
        title={
          <>
            Tools of the{" "}
            <span className="font-serif-italic text-accent">trade.</span>
          </>
        }
        description="The stack I reach for when shipping production software — from typed frontends to containerised backends."
      >
        <TechStack />
      </Section>

      <Section
        id="projects"
        index="03"
        command="Selected work"
        title={
          <>
            Selected{" "}
            <span className="font-serif-italic text-accent">work.</span>
          </>
        }
        description="Real products for real institutions. Filter by technology, hover a row for a preview, open a case study for the engineering details."
        action={{ href: "/projects", label: "All projects" }}
      >
        <Suspense fallback={<PanelSkeleton rows={4} />}>
          <ProjectsSection />
        </Suspense>
      </Section>

      <Section
        id="blogs"
        index="04"
        command="Writing"
        title={
          <>
            Technical{" "}
            <span className="font-serif-italic text-accent">writing.</span>
          </>
        }
        description="Notes on building systems, motion engineering, computer vision, and the occasional hard-won lesson."
        action={{ href: "/blogs", label: "All writing" }}
      >
        <Suspense fallback={<PanelSkeleton rows={3} />}>
          <BlogsSection />
        </Suspense>
      </Section>

      <Section
        id="experience"
        index="05"
        command="Experience"
        title={
          <>
            The <span className="font-serif-italic text-accent">timeline.</span>
          </>
        }
        description="Roles, companies, and community work that shaped how I build software."
        action={{ href: "/experience", label: "Full history" }}
      >
        <Suspense fallback={<PanelSkeleton rows={4} />}>
          <ExperienceSection />
        </Suspense>
      </Section>

      <Section
        id="contact"
        index="06"
        command="Contact"
        title={
          <>
            Open a{" "}
            <span className="font-serif-italic text-accent">channel.</span>
          </>
        }
        description="Have a product to ship, a system to untangle, or a team to level up? Send a message."
      >
        <ContactTerminal />
      </Section>
    </>
  );
}

function Section({
  id,
  index,
  command,
  title,
  description,
  action,
  children,
}: {
  id: string;
  index: string;
  command: string;
  title: React.ReactNode;
  description: string;
  action?: { href: string; label: string };
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="relative border-t border-line py-20 md:py-28">
      <div className="container-site">
        <div className="mb-12 flex flex-col gap-8 md:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index={index}
            command={command}
            title={title}
            description={description}
          />
          {action ? (
            <Link
              href={action.href}
              data-cursor
              data-cursor-label="open"
              className="group inline-flex shrink-0 items-center gap-2 self-start text-sm font-medium text-foreground transition-colors hover:text-accent lg:self-auto"
            >
              {action.label}
              <span className="grid size-7 place-items-center rounded-full border border-line transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
                <ArrowUpRight className="size-3.5" />
              </span>
            </Link>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}

async function GraphSection() {
  await connection();
  const data = buildContributionGraph();
  return <ContributionGraph data={data} />;
}

async function ProjectsSection() {
  const projects = await getProjects();
  return <ProjectList projects={projects} />;
}

async function BlogsSection() {
  const blogs = await getBlogs({ limit: 4 });
  return <BlogList blogs={blogs} />;
}

async function ExperienceSection() {
  const experiences = await getExperiences();
  return <ExperienceTimeline experiences={experiences} />;
}

function PanelSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="space-y-3" aria-hidden>
      {Array.from({ length: rows }, (_, index) => `row-${index}`).map((key) => (
        <div
          key={key}
          className="h-20 animate-pulse rounded-xl border border-line bg-surface/40"
        />
      ))}
    </div>
  );
}
