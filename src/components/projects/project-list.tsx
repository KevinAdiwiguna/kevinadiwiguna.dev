"use client";

import { ArrowUpRight, Star } from "lucide-react";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import {
  Flip,
  gsap,
  prefersReducedMotion,
  useGSAP,
} from "@/components/motion/gsap";
import type { ProjectView } from "@/lib/data/projects";
import { cn } from "@/lib/utils";

const MAX_FILTERS = 9;

export function ProjectList({ projects }: { projects: ProjectView[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const flipState = useRef<ReturnType<typeof Flip.getState> | null>(null);
  const [filter, setFilter] = useState("all");

  const filters = useMemo(() => {
    const counts = new Map<string, number>();
    for (const project of projects) {
      for (const tech of project.tech) {
        counts.set(tech, (counts.get(tech) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, MAX_FILTERS)
      .map(([tech]) => tech);
  }, [projects]);

  const visible = useMemo(() => {
    if (filter === "all") return projects;
    return projects.filter((project) =>
      project.tech.some((tech) => tech === filter),
    );
  }, [filter, projects]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        ".project-row",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.07,
          ease: "expo.out",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 80%",
            once: true,
          },
        },
      );
    },
    { scope: ref },
  );

  useGSAP(
    () => {
      if (!flipState.current) return;
      const state = flipState.current;
      flipState.current = null;
      Flip.from(state, {
        duration: 0.45,
        ease: "power2.inOut",
        absolute: true,
        stagger: 0.02,
      });
    },
    { scope: ref, dependencies: [filter] },
  );

  const changeFilter = (next: string) => {
    if (next === filter) return;
    if (listRef.current) {
      flipState.current = Flip.getState(
        Array.from(listRef.current.children) as HTMLElement[],
      );
    }
    setFilter(next);
  };

  return (
    <div ref={ref} className="space-y-8">
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-2 text-sm text-muted">Filter</span>
        <FilterButton
          active={filter === "all"}
          onClick={() => changeFilter("all")}
        >
          all
          <span className="opacity-50">[{projects.length}]</span>
        </FilterButton>
        {filters.map((tech) => (
          <FilterButton
            key={tech}
            active={filter === tech}
            onClick={() => changeFilter(tech)}
          >
            {tech}
          </FilterButton>
        ))}
      </div>

      <div ref={listRef} className="border-t border-line">
        {visible.map((project, index) => (
          <ProjectRow key={project.id} project={project} index={index} />
        ))}
        {visible.length === 0 ? (
          <p className="py-14 text-center text-sm text-muted">
            No projects match “{filter}”.
          </p>
        ) : null}
      </div>
    </div>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[0.58rem] tracking-[0.06em] uppercase transition-colors",
        active
          ? "border-accent bg-accent text-accent-foreground"
          : "border-line text-muted hover:border-line-strong hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}

function ProjectRow({
  project,
  index,
}: {
  project: ProjectView;
  index: number;
}) {
  const hue = 70 + index * 47;
  const titleRef = useRef<HTMLHeadingElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);
  const quickRef = useRef<{
    titleX: (value: number) => void;
    arrowX: (value: number) => void;
    arrowY: (value: number) => void;
  } | null>(null);

  const getQuick = () => {
    if (!quickRef.current && titleRef.current && arrowRef.current) {
      quickRef.current = {
        titleX: gsap.quickTo(titleRef.current, "x", {
          duration: 0.5,
          ease: "expo.out",
        }),
        arrowX: gsap.quickTo(arrowRef.current, "x", {
          duration: 0.45,
          ease: "power3.out",
        }),
        arrowY: gsap.quickTo(arrowRef.current, "y", {
          duration: 0.45,
          ease: "power3.out",
        }),
      };
    }
    return quickRef.current;
  };

  const onPointerMove = (event: React.PointerEvent<HTMLAnchorElement>) => {
    if (prefersReducedMotion()) return;
    const arrow = arrowRef.current;
    const quick = getQuick();
    if (!arrow || !quick) return;
    const rect = arrow.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = event.clientX - cx;
    const dy = event.clientY - cy;
    const distance = Math.hypot(dx, dy);
    if (distance < 140) {
      quick.arrowX(dx * 0.16);
      quick.arrowY(dy * 0.16);
    } else {
      quick.arrowX(0);
      quick.arrowY(0);
    }
  };

  const onPointerEnter = () => {
    if (prefersReducedMotion()) return;
    getQuick()?.titleX(8);
  };

  const onPointerLeave = () => {
    if (prefersReducedMotion()) return;
    const quick = getQuick();
    quick?.titleX(0);
    quick?.arrowX(0);
    quick?.arrowY(0);
  };

  return (
    <Link
      href={`/projects/${project.slug}`}
      data-cursor
      data-cursor-label="view"
      data-preview-title={project.title}
      data-preview-meta={`${project.role} — ${project.year}`}
      data-preview-hue={String(hue)}
      data-preview-src={project.thumbnailUrl ?? undefined}
      onPointerMove={onPointerMove}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      className="project-row group relative grid grid-cols-[auto_1fr_auto] items-start gap-4 border-b border-line px-2 py-6 transition-colors hover:bg-surface/60 md:grid-cols-[3.5rem_1fr_1fr_auto] md:items-center md:gap-6 md:py-8"
    >
      <span className="font-mono text-[0.68rem] tracking-[0.1em] text-muted transition-colors group-hover:text-accent">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <h3
            ref={titleRef}
            className="truncate font-display text-2xl font-semibold tracking-[-0.03em] transition-colors group-hover:text-accent md:text-[1.75rem]"
          >
            {project.title}
          </h3>
          {project.featured ? (
            <Star className="size-3 shrink-0 fill-accent text-accent" />
          ) : null}
        </div>
        <p className="mt-1.5 line-clamp-2 max-w-md text-xs leading-relaxed text-muted md:text-[0.8rem]">
          {project.summary}
        </p>
      </div>

      <div className="col-span-2 flex flex-wrap gap-x-2 gap-y-1 md:col-span-1 md:justify-self-start">
        {project.tech.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-line px-2 py-0.5 font-mono text-[0.5rem] tracking-[0.04em] text-muted uppercase"
          >
            {tech}
          </span>
        ))}
        {project.tech.length > 4 ? (
          <span className="px-1 font-mono text-[0.5rem] text-muted/60">
            +{project.tech.length - 4}
          </span>
        ) : null}
      </div>

      <div className="flex items-center gap-4">
        <span className="hidden font-mono text-[0.6rem] tracking-[0.1em] text-muted sm:inline">
          {project.year}
        </span>
        <span
          ref={arrowRef}
          className="flex size-9 items-center justify-center rounded-full border border-line transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground"
        >
          <ArrowUpRight className="size-4" />
        </span>
      </div>
    </Link>
  );
}
