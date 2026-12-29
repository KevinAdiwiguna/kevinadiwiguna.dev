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
      <div className="space-y-3 overflow-hidden border-y border-line py-5">
        <div className="tech-marquee">
          <Marquee copyClassName="gap-6 pr-6" speed={34}>
            {allTech.map((item) => (
              <span
                key={item}
                className="flex items-center gap-6 text-sm whitespace-nowrap text-foreground/55"
              >
                {item}
                <span className="size-1 rounded-full bg-accent" />
              </span>
            ))}
          </Marquee>
        </div>
        <div className="tech-marquee">
          <Marquee copyClassName="gap-6 pr-6" speed={44} reverse>
            {[...allTech].reverse().map((item) => (
              <span
                key={item}
                className="flex items-center gap-6 text-sm whitespace-nowrap text-foreground/25"
              >
                {item}
                <span className="size-1 rounded-full bg-accent/60" />
              </span>
            ))}
          </Marquee>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {techGroups.map((group) => (
          // biome-ignore lint/a11y/noStaticElementInteractions: hover only changes visual emphasis
          <div
            key={group.id}
            className={cn(
              "tech-card group relative rounded-[22px] border border-line bg-surface/50 p-6 transition-colors duration-300 md:p-7",
              activeGroup === group.id ? "bg-surface" : "hover:bg-surface",
            )}
            onMouseEnter={() => setActiveGroup(group.id)}
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-[15px] font-medium tracking-tight text-foreground">
                {group.label}
              </h3>
              <span className="font-mono text-[0.58rem] tracking-[0.12em] text-muted">
                {String(group.items.length).padStart(2, "0")}
              </span>
            </div>

            <ul className="mt-5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className="tech-chip">
                  <span className="inline-flex cursor-default items-center rounded-full border border-line bg-background/50 px-3 py-1 text-[0.78rem] text-foreground/70 transition-colors hover:border-accent/50 hover:text-foreground">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
