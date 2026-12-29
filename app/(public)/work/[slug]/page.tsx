import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { prisma } from "@/lib/db";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { fallbackProjects } from "@/lib/content/fallback";

type ProjectDetail = {
  title: string;
  description: string;
  content: string;
  category: string;
  year: string;
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  status: string;
  featured: boolean;
};

async function getProject(slug: string): Promise<ProjectDetail | null> {
  try {
    const project = await prisma.project.findUnique({ where: { slug } });
    if (project && project.status === "published") {
      return {
        title: project.title,
        description: project.description,
        content: project.content ?? "",
        category: "Project",
        year: String((project.publishedAt ?? project.createdAt).getFullYear()),
        tech: [],
        githubUrl: project.githubUrl ?? undefined,
        liveUrl: project.liveUrl ?? undefined,
        status: project.status,
        featured: project.featured,
      };
    }
  } catch {
    // fall through to curated content
  }
  const entry = fallbackProjects.find((p) => p.slug === slug);
  if (!entry) return null;
  return {
    title: entry.title,
    description: entry.description,
    content: entry.content,
    category: entry.category,
    year: entry.year,
    tech: entry.tech,
    githubUrl: entry.githubUrl,
    liveUrl: entry.liveUrl,
    status: "published",
    featured: true,
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const project = await prisma.project.findUnique({ where: { slug } });
    if (project) {
      return {
        title: project.seoTitle ?? project.title,
        description: project.seoDescription ?? project.description,
      };
    }
  } catch {
    // ignore
  }
  const entry = fallbackProjects.find((p) => p.slug === slug);
  if (!entry) return { title: "Project" };
  return { title: entry.title, description: entry.description };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">
        <section className="border-b border-border">
          <div className="mx-auto max-w-[1200px] px-5 pt-12 pb-14 sm:px-8 md:pt-16 md:pb-20">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              All projects
            </Link>
            <div className="mt-10">
              <p className="eyebrow">
                <span className="eyebrow-index">{project.category}</span>
                <span aria-hidden="true">/</span>
                <span>{project.year}</span>
              </p>
            </div>
            <h1 className="display mt-5 max-w-4xl text-[clamp(2.4rem,5.4vw,4.4rem)]">
              {project.title}
            </h1>
            <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-ink-soft">
              {project.description}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-primary"
                >
                  Live demo
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-medium transition-colors hover:border-foreground/30"
                >
                  GitHub repository
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1200px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.5fr_0.85fr] md:gap-16 md:py-20">
          <div>
            <p className="eyebrow">Overview</p>
            <h2 className="display mt-4 text-3xl md:text-4xl">
              About this <span className="font-serif-italic">project.</span>
            </h2>
            {project.content ? (
              <div className="article-body mt-6 max-w-2xl">
                {project.content.split("\n\n").map((block, i) => (
                  <p key={i} className="whitespace-pre-wrap">
                    {block}
                  </p>
                ))}
              </div>
            ) : (
              <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
                No detailed write-up has been published for this project yet.
              </p>
            )}
          </div>

          <aside className="h-fit rounded-[22px] border border-border bg-card p-6 md:p-7">
            <p className="eyebrow">Project details</p>
            <dl className="mt-5 divide-y divide-border text-sm">
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-muted-foreground">Category</dt>
                <dd className="font-medium">{project.category}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-muted-foreground">Year</dt>
                <dd className="font-medium">{project.year}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-muted-foreground">Status</dt>
                <dd className="font-medium capitalize">{project.status}</dd>
              </div>
              {project.tech.length > 0 && (
                <div className="py-4">
                  <dt className="text-muted-foreground">Technology</dt>
                  <dd className="mt-3 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-border bg-background px-3 py-1 text-xs text-ink-soft"
                      >
                        {t}
                      </span>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </aside>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
