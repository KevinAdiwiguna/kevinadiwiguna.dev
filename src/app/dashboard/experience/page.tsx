import { ExternalLink, Pencil } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { DeleteButton } from "@/components/dashboard/delete-button";
import { DashboardPageHeader } from "@/components/dashboard/page-header";
import { formatMonth } from "@/lib/content";
import { getAdminExperiences } from "@/lib/data/admin";
import { cn } from "@/lib/utils";

export default function AdminExperiencePage() {
  return (
    <div>
      <DashboardPageHeader
        index="06"
        title="Experience"
        description="Chronology entries rendered as a pinned scrollytelling timeline."
        action={{ href: "/dashboard/experience/new", label: "new entry" }}
      />
      <Suspense
        fallback={
          <div className="h-72 animate-pulse rounded-sm border border-line bg-surface/40" />
        }
      >
        <ExperienceList />
      </Suspense>
    </div>
  );
}

async function ExperienceList() {
  const experiences = await getAdminExperiences();

  if (experiences.length === 0) {
    return (
      <div className="rounded-sm border border-dashed border-line-strong bg-surface/30 px-6 py-16 text-center">
        <p className="font-mono text-xs text-muted">No timeline entries yet.</p>
        <Link
          href="/dashboard/experience/new"
          className="mt-4 inline-flex h-9 items-center bg-accent px-4 font-mono text-[0.55rem] tracking-[0.12em] text-accent-foreground uppercase"
        >
          create entry
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {experiences.map((experience) => (
        <article
          key={experience.id}
          className="flex flex-wrap items-center gap-4 rounded-sm border border-line bg-surface/40 px-4 py-4"
        >
          <span className="flex size-9 shrink-0 items-center justify-center border border-line font-mono text-[0.55rem] text-accent">
            {String(experience.order).padStart(2, "0")}
          </span>
          <div className="min-w-0 flex-1">
            <p className="flex flex-wrap items-center gap-2 text-sm font-medium">
              {experience.company}
              {experience.current ? (
                <span className="rounded-full border border-accent/30 px-2 py-0.5 font-mono text-[0.45rem] tracking-[0.08em] text-accent uppercase">
                  current
                </span>
              ) : null}
            </p>
            <p className="mt-0.5 text-xs text-muted">{experience.role}</p>
          </div>
          <div className="text-right font-mono text-[0.52rem] tracking-[0.08em] text-muted uppercase">
            <p>
              {formatMonth(experience.startDate)} —{" "}
              {experience.current
                ? "now"
                : experience.endDate
                  ? formatMonth(experience.endDate)
                  : "—"}
            </p>
            <p
              className={cn(
                "mt-0.5",
                experience.current ? "text-accent" : "text-muted/60",
              )}
            >
              {experience.location ?? "remote"}
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <Link
              href="/experience"
              target="_blank"
              aria-label="View timeline"
              className="flex size-8 items-center justify-center rounded-sm border border-line text-muted transition-colors hover:border-accent hover:text-accent"
            >
              <ExternalLink className="size-3.5" />
            </Link>
            <Link
              href={`/dashboard/experience/${experience.id}/edit`}
              aria-label="Edit experience"
              className="flex size-8 items-center justify-center rounded-sm border border-line text-muted transition-colors hover:border-accent hover:text-accent"
            >
              <Pencil className="size-3.5" />
            </Link>
            <DeleteButton
              type="experience"
              id={experience.id}
              label="experience entry"
            />
          </div>
        </article>
      ))}
    </div>
  );
}
