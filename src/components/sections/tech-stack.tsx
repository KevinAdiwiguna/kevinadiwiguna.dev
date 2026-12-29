"use client";

import { useRef, useState } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/components/motion/gsap";
import { Marquee } from "@/components/motion/marquee";
import { allTech, techGroups } from "@/lib/content";
import { cn } from "@/lib/utils";

export function TechStack() {
  const ref = useRef<HTMLDivElement>(null);
  const [activeGroup, setActiveGroup] = useState<string>("frontend");

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const tl = gsap.timeline({
        defaults: { ease: "expo.out" },
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
          once: true,
        },
      });

      tl.from(".tech-marquee", {
        opacity: 0,
        y: 18,
        duration: 0.7,
        stagger: 0.1,
      })
        .fromTo(
          ".tech-card",
          { opacity: 0, y: 34, clipPath: "inset(0 0 100% 0)" },
          {
            opacity: 1,
            y: 0,
            clipPath: "inset(0 0 0% 0)",
            duration: 0.85,
            stagger: 0.08,
          },
          "-=0.45",
        )
        .from(
          ".tech-chip",
          { opacity: 0, y: 8, duration: 0.45, stagger: 0.012 },
          "-=0.6",
        );
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="space-y-10">
      <div className="space-y-3 overflow-hidden border-y border-line py-4">
        <div className="tech-marquee">
          <Marquee copyClassName="gap-6 pr-6" speed={34}>
            {allTech.map((item) => (
              <span
                key={item}
                className="flex items-center gap-6 font-mono text-sm tracking-[0.08em] whitespace-nowrap text-foreground/50 uppercase"
              >
                {item}
                <span className="text-accent/60">✳</span>
              </span>
            ))}
          </Marquee>
        </div>
        <div className="tech-marquee">
          <Marquee copyClassName="gap-6 pr-6" speed={44} reverse>
            {[...allTech].reverse().map((item) => (
              <span
                key={item}
                className="flex items-center gap-6 font-mono text-sm tracking-[0.08em] whitespace-nowrap text-foreground/25 uppercase"
              >
                {item}
                <span className="text-accent/60">✳</span>
              </span>
            ))}
          </Marquee>
        </div>
      </div>

      <div className="grid gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-2">
        {techGroups.map((group) => (
          // biome-ignore lint/a11y/noStaticElementInteractions: hover only changes visual emphasis
          <div
            key={group.id}
            className={cn(
              "tech-card group relative bg-surface/60 p-5 transition-colors duration-300 md:p-7",
              activeGroup === group.id ? "bg-surface" : "hover:bg-surface",
            )}
            onMouseEnter={() => setActiveGroup(group.id)}
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[0.55rem] tracking-[0.12em] text-accent">
                  ~/{group.technicalLabel}
                </span>
                <h3 className="font-mono text-sm tracking-[0.06em] text-foreground uppercase">
                  {group.label}
                </h3>
              </div>
              <span className="font-mono text-[0.55rem] text-muted">
                [{String(group.items.length).padStart(2, "0")}]
              </span>
            </div>

            <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2.5">
              {group.items.map((item) => (
                <li key={item} className="tech-chip">
                  <span className="group/item inline-flex cursor-default items-center gap-1.5 font-mono text-[0.7rem] tracking-[0.03em] text-muted transition-colors hover:text-accent">
                    <span className="size-1 bg-line-strong transition-colors group-hover/item:bg-accent" />
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <span
              aria-hidden
              className="pointer-events-none absolute right-4 bottom-3 font-mono text-[0.5rem] tracking-[0.14em] text-muted/40 uppercase"
            >
              {group.id === activeGroup ? "selected" : "hover"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
