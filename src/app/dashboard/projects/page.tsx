import { ExternalLink, Pencil } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { DeleteButton } from "@/components/dashboard/delete-button";
import { DashboardPageHeader } from "@/components/dashboard/page-header";
import { formatDate } from "@/lib/content";
import { getAdminProjects } from "@/lib/data/admin";
import { cn } from "@/lib/utils";

export default function AdminProjectsPage() {
  return (
    <div>
      <DashboardPageHeader
        index="04"
        title="Projects"
        description="Manage case studies, publish state, ordering, and cover uploads."
        action={{ href: "/dashboard/projects/new", label: "new project" }}
      />
      <Suspense fallback={<TableSkeleton />}>
        <ProjectsTable />
      </Suspense>
    </div>
  );
}

async function ProjectsTable() {
  const projects = await getAdminProjects();

  if (projects.length === 0) {
    return (
      <EmptyState
        message="No projects yet. Create the first case study."
        href="/dashboard/projects/new"
      />
    );
  }

  return (
    <div className="overflow-x-auto rounded-sm border border-line">
      <table className="w-full min-w-[720px] border-collapse text-left">
        <thead>
          <tr className="border-b border-line bg-surface/60 font-mono text-[0.52rem] tracking-[0.12em] text-muted uppercase">
            <th className="px-4 py-3 font-normal">project</th>
            <th className="px-4 py-3 font-normal">status</th>
            <th className="px-4 py-3 font-normal">year</th>
            <th className="px-4 py-3 font-normal">order</th>
            <th className="px-4 py-3 font-normal">updated</th>
            <th className="px-4 py-3 text-right font-normal">actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {projects.map((project) => (
            <tr key={project.id} className="group hover:bg-surface/40">
              <td className="px-4 py-3">
                <p className="flex items-center gap-2 text-sm font-medium">
                  {project.title}
                  {project.featured ? (
                    <span className="rounded-full border border-accent/30 px-1.5 py-0.5 font-mono text-[0.45rem] tracking-[0.08em] text-accent uppercase">
                      featured
                    </span>
                  ) : null}
                </p>
                <p className="mt-0.5 font-mono text-[0.52rem] text-muted">
                  /{project.slug}
                </p>
              </td>
              <td className="px-4 py-3">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[0.48rem] tracking-[0.1em] uppercase",
                    project.status === "PUBLISHED"
                      ? "border-accent/30 text-accent"
                      : "border-line text-muted",
                  )}
                >
                  <span
                    className={cn(
                      "size-1 rounded-full",
                      project.status === "PUBLISHED" ? "bg-accent" : "bg-muted",
                    )}
                  />
                  {project.status}
                </span>
              </td>
              <td className="px-4 py-3 font-mono text-[0.6rem] text-muted">
                {project.year}
              </td>
              <td className="px-4 py-3 font-mono text-[0.6rem] text-muted">
                {project.order}
              </td>
              <td className="px-4 py-3 font-mono text-[0.55rem] text-muted">
                {formatDate(project.updatedAt)}
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center justify-end gap-1.5">
                  {project.status === "PUBLISHED" ? (
                    <Link
                      href={`/projects/${project.slug}`}
                      target="_blank"
                      aria-label="View project"
                      className="flex size-8 items-center justify-center rounded-sm border border-line text-muted transition-colors hover:border-accent hover:text-accent"
                    >
                      <ExternalLink className="size-3.5" />
                    </Link>
                  ) : null}
                  <Link
                    href={`/dashboard/projects/${project.id}/edit`}
                    aria-label="Edit project"
                    className="flex size-8 items-center justify-center rounded-sm border border-line text-muted transition-colors hover:border-accent hover:text-accent"
                  >
                    <Pencil className="size-3.5" />
                  </Link>
                  <DeleteButton
                    type="project"
                    id={project.id}
                    label="project"
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function EmptyState({ message, href }: { message: string; href: string }) {
  return (
    <div className="rounded-sm border border-dashed border-line-strong bg-surface/30 px-6 py-16 text-center">
      <p className="font-mono text-xs text-muted">{message}</p>
      <Link
        href={href}
        className="mt-4 inline-flex h-9 items-center bg-accent px-4 font-mono text-[0.55rem] tracking-[0.12em] text-accent-foreground uppercase"
      >
        create now
      </Link>
    </div>
  );
}

function TableSkeleton() {
  return (
    <div className="h-72 animate-pulse rounded-sm border border-line bg-surface/40" />
  );
}
