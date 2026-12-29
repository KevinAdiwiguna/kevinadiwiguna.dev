import { ArrowLeft, ArrowUpRight, CodeXml } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { TiptapRenderer } from "@/components/blog/tiptap-renderer";
import { ArticleReveal } from "@/components/motion/article-reveal";
import { formatDate } from "@/lib/content";
import { getProjectBySlug, getProjects } from "@/lib/data/projects";

type PageParams = { params: Promise<{ slug: string }> };

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      type: "article",
    },
  };
}

export default function ProjectDetailPage({ params }: PageParams) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <ProjectDetail params={params} />
    </Suspense>
  );
}

async function ProjectDetail({ params }: PageParams) {
  const { slug } = await params;
  const [project, projects] = await Promise.all([
    getProjectBySlug(slug),
    getProjects(),
  ]);

  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const hue = 70 + Math.max(index, 0) * 47;

  return (
    <>
      <header className="border-b border-line pt-10 pb-12 md:pt-14 md:pb-16">
        <div className="container-site">
          <Link
            href="/projects"
            className="group mb-10 inline-flex items-center gap-2 font-mono text-[0.58rem] tracking-[0.14em] text-muted uppercase transition-colors hover:text-accent"
          >
            <ArrowLeft className="size-3 transition-transform group-hover:-translate-x-0.5" />
            cd ../projects
          </Link>

          <div className="grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
            <div>
              <div className="mb-4 flex items-center gap-3 font-mono text-[0.6rem] tracking-[0.14em] text-muted uppercase">
                <span className="text-accent">
                  {String(Math.max(index + 1, 1)).padStart(2, "0")}.
                </span>
                <span className="h-px w-8 bg-line-strong" />
                <span>case study</span>
                <span className="text-muted/50">/ {project.year}</span>
              </div>
              <h1 className="display-xl text-[clamp(2.8rem,7.5vw,7rem)] text-balance">
                {project.title}
              </h1>
              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
                {project.summary}
              </p>
            </div>

            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-line bg-line font-mono text-[0.55rem] tracking-[0.1em] uppercase">
                <div className="bg-surface p-3">
                  <p className="text-muted/60">role</p>
                  <p className="mt-1 text-foreground/85 normal-case">
                    {project.role}
                  </p>
                </div>
                <div className="bg-surface p-3">
                  <p className="text-muted/60">year</p>
                  <p className="mt-1 text-foreground/85">{project.year}</p>
                </div>
                <div className="col-span-2 bg-surface p-3">
                  <p className="text-muted/60">stack</p>
                  <p className="mt-1 leading-relaxed text-foreground/85 normal-case">
                    {project.tech.join(" · ")}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex h-10 items-center gap-2 bg-accent px-4 font-mono text-[0.58rem] tracking-[0.14em] text-accent-foreground uppercase transition-colors hover:bg-foreground"
                  >
                    live site
                    <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                ) : null}
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 border border-line-strong px-4 font-mono text-[0.58rem] tracking-[0.14em] uppercase transition-colors hover:border-accent hover:text-accent"
                  >
                    <CodeXml className="size-3.5" />
                    source
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container-site py-10 md:py-14">
        <div
          className="relative mb-12 flex aspect-[16/8] items-end overflow-hidden rounded-sm border border-line p-6 md:mb-16 md:p-10"
          style={{
            background: `radial-gradient(130% 130% at 18% 8%, hsl(${hue} 80% 60% / 0.75), hsl(${hue + 40} 55% 10%) 55%, #080808)`,
          }}
        >
          {project.thumbnailUrl ? (
            // biome-ignore lint/performance/noImgElement: remote R2 thumbnail with unknown dimensions
            <img
              src={project.thumbnailUrl}
              alt={project.title}
              className="absolute inset-0 size-full object-cover"
            />
          ) : null}
          <div className="relative z-10 flex w-full items-end justify-between gap-4">
            <span className="font-display text-[clamp(3rem,9vw,8rem)] leading-none text-black/20">
              {project.title.slice(0, 2).toUpperCase()}
            </span>
            <div className="text-right font-mono text-[0.55rem] tracking-[0.14em] text-white/70 uppercase">
              <p>ref: {project.slug}</p>
              <p>{formatDate(project.createdAt)}</p>
            </div>
          </div>
        </div>

        <div className="grid gap-12 lg:grid-cols-[0.32fr_1fr]">
          <aside className="space-y-8 lg:sticky lg:top-28 lg:self-start">
            <div>
              <p className="terminal-line mb-3">{"// engineering spec"}</p>
              <dl className="space-y-3 font-mono text-[0.6rem] tracking-[0.04em]">
                <div className="flex justify-between gap-3 border-b border-line pb-2">
                  <dt className="text-muted uppercase">status</dt>
                  <dd className="text-accent">{project.status}</dd>
                </div>
                <div className="flex justify-between gap-3 border-b border-line pb-2">
                  <dt className="text-muted uppercase">featured</dt>
                  <dd>{project.featured ? "true" : "false"}</dd>
                </div>
                <div className="flex justify-between gap-3 border-b border-line pb-2">
                  <dt className="text-muted uppercase">updated</dt>
                  <dd>{formatDate(project.updatedAt)}</dd>
                </div>
              </dl>
            </div>

            <div>
              <p className="terminal-line mb-3">{"// technologies"}</p>
              <ul className="flex flex-wrap gap-1.5">
                {project.tech.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.52rem] tracking-[0.04em] text-muted uppercase"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-sm border border-line bg-surface/40 p-4">
              <p className="font-mono text-[0.55rem] leading-relaxed tracking-[0.04em] text-muted">
                Need something similar?{" "}
                <a
                  href="/#contact"
                  className="border-b border-accent/40 text-accent hover:border-accent"
                >
                  open a channel
                </a>
                .
              </p>
            </div>
          </aside>

          <article className="min-w-0">
            <ArticleReveal>
              <TiptapRenderer content={project.description} />
            </ArticleReveal>
          </article>
        </div>

        {next ? (
          <Link
            href={`/projects/${next.slug}`}
            className="group mt-16 flex items-center justify-between gap-6 border-t border-line pt-6"
          >
            <div>
              <p className="font-mono text-[0.55rem] tracking-[0.14em] text-muted uppercase">
                next case
              </p>
              <p className="mt-2 font-display text-2xl tracking-tight uppercase transition-colors group-hover:text-accent md:text-4xl">
                {next.title}
              </p>
            </div>
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-line transition-all group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
              <ArrowUpRight className="size-5" />
            </span>
          </Link>
        ) : null}
      </div>
    </>
  );
}

function DetailSkeleton() {
  return (
    <div className="container-site py-20">
      <div className="h-8 w-32 animate-pulse rounded bg-surface-2" />
      <div className="mt-10 h-24 w-3/4 animate-pulse rounded bg-surface-2" />
      <div className="mt-16 h-96 animate-pulse rounded-sm border border-line bg-surface/40" />
    </div>
  );
}
