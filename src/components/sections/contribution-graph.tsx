"use client";

import { Activity, Flame, Terminal } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/components/motion/gsap";
import type { ContributionDay } from "@/lib/content";
import { formatDate } from "@/lib/content";
import { cn } from "@/lib/utils";

const levelClasses: Record<ContributionDay["level"], string> = {
  0: "bg-foreground/[0.045] border-line/50",
  1: "bg-accent/25 border-accent/10",
  2: "bg-accent/45 border-accent/20",
  3: "bg-accent/70 border-accent/30",
  4: "bg-accent border-accent",
};

export function ContributionGraph({ data }: { data: ContributionDay[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<ContributionDay>(
    data[data.length - 1] ?? { date: "", count: 0, level: 0 },
  );

  const weeks = useMemo(() => {
    const chunks: ContributionDay[][] = [];
    for (let i = 0; i < data.length; i += 7) {
      chunks.push(data.slice(i, i + 7));
    }
    return chunks;
  }, [data]);

  const stats = useMemo(() => {
    const total = data.reduce((sum, day) => sum + day.count, 0);
    let currentStreak = 0;
    let longestStreak = 0;
    let running = 0;

    for (const day of data) {
      if (day.count > 0) {
        running += 1;
        longestStreak = Math.max(longestStreak, running);
      } else {
        running = 0;
      }
    }

    for (let i = data.length - 1; i >= 0; i -= 1) {
      const day = data[i];
      if (!day || day.count === 0) break;
      currentStreak += 1;
    }

    return { total, currentStreak, longestStreak };
  }, [data]);

  const monthLabels = useMemo(() => {
    const labels: { week: number; label: string }[] = [];
    let lastMonth = "";

    weeks.forEach((week, weekIndex) => {
      const first = week[0];
      if (!first) return;
      const date = new Date(first.date);
      const month = date.toLocaleDateString("en-GB", { month: "short" });
      if (month !== lastMonth && date.getDate() <= 14) {
        labels.push({ week: weekIndex, label: month });
        lastMonth = month;
      }
    });

    return labels;
  }, [weeks]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from(".contrib-cell", {
        opacity: 0,
        scale: 0.55,
        duration: 0.45,
        ease: "power2.out",
        stagger: { each: 0.0018, from: "start" },
        scrollTrigger: {
          trigger: ref.current,
          start: "top 84%",
          once: true,
        },
      });

      gsap.from(".contrib-stat", {
        opacity: 0,
        y: 16,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 84%",
          once: true,
        },
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="space-y-6">
      <div className="grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-3">
        <Stat
          icon={<Activity className="size-3.5" />}
          label="contributions"
          value={stats.total}
          hint="last 12 months"
        />
        <Stat
          icon={<Flame className="size-3.5" />}
          label="current streak"
          value={`${stats.currentStreak}d`}
          hint="consecutive days"
        />
        <Stat
          icon={<Terminal className="size-3.5" />}
          label="longest streak"
          value={`${stats.longestStreak}d`}
          hint="all-time run"
        />
      </div>

      <div className="rounded-sm border border-line bg-surface/40 p-4 md:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 font-mono text-[0.58rem] tracking-[0.12em] text-muted uppercase">
          <span>
            <span className="text-accent">$</span> git log --activity
            --since=1.year
          </span>
          <span className="text-foreground/80" aria-live="polite">
            {selected.date
              ? `${formatDate(selected.date)} — ${selected.count} commit${selected.count === 1 ? "" : "s"}`
              : "no data"}
          </span>
        </div>

        <div className="hide-scrollbar overflow-x-auto pb-1">
          <div className="min-w-[760px]">
            <div className="relative mb-2 h-3">
              {monthLabels.map(({ week, label }) => (
                <span
                  key={`${label}-${week}`}
                  className="absolute font-mono text-[0.52rem] tracking-[0.1em] text-muted/70 uppercase"
                  style={{ left: `${(week / weeks.length) * 100}%` }}
                >
                  {label}
                </span>
              ))}
            </div>
            <div className="flex gap-1">
              <div className="mr-1 flex flex-col justify-between py-0.5 font-mono text-[0.5rem] text-muted/60">
                <span>mon</span>
                <span>wed</span>
                <span>fri</span>
              </div>
              <div className="grid flex-1 grid-flow-col grid-rows-7 gap-1">
                {data.map((day) => (
                  // biome-ignore lint/a11y/noStaticElementInteractions: hover previews a day; grid is decorative
                  <div
                    key={day.date}
                    className={cn(
                      "contrib-cell size-[11px] rounded-[2px] border transition-[transform,outline-color] duration-150 hover:z-10 hover:scale-150 hover:outline hover:outline-1 hover:outline-foreground/60",
                      levelClasses[day.level],
                    )}
                    onMouseEnter={() => setSelected(day)}
                    title={`${formatDate(day.date)} — ${day.count} contributions`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 font-mono text-[0.52rem] tracking-[0.1em] text-muted uppercase">
          <span>scroll horizontally on mobile →</span>
          <span className="flex items-center gap-1.5">
            less
            {[0, 1, 2, 3, 4].map((level) => (
              <span
                key={level}
                className={cn(
                  "size-[9px] rounded-[2px] border",
                  levelClasses[level as ContributionDay["level"]],
                )}
              />
            ))}
            more
          </span>
        </div>
      </div>
    </div>
  );
}

function Stat({
  icon,
  label,
  value,
  hint,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  hint: string;
}) {
  return (
    <div className="contrib-stat flex items-center gap-4 bg-surface/70 p-4">
      <span className="flex size-9 items-center justify-center border border-line text-accent">
        {icon}
      </span>
      <div>
        <p className="font-mono text-[0.55rem] tracking-[0.14em] text-muted uppercase">
          {label}
        </p>
        <p className="mt-0.5 flex items-baseline gap-2 font-mono text-lg text-foreground">
          {value}
          <span className="text-[0.5rem] tracking-[0.08em] text-muted/70 uppercase">
            {hint}
          </span>
        </p>
      </div>
    </div>
  );
}
