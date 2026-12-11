"use client";

import { useRef, useState } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/components/motion/gsap";
import { allTech, techGroups } from "@/lib/content";
import { cn } from "@/lib/utils";

export function TechStack() {
  const ref = useRef<HTMLDivElement>(null);
  const [activeGroup, setActiveGroup] = useState<string>("frontend");

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(".tech-card", {
        opacity: 0,
        y: 28,
        duration: 0.7,
        stagger: 0.07,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="space-y-10">
      <div className="space-y-3 overflow-hidden border-y border-line py-4">
        <MarqueeRow items={allTech} />
        <MarqueeRow items={[...allTech].reverse()} reverse />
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
                <li key={item}>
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

function MarqueeRow({
  items,
  reverse = false,
}: {
  items: string[];
  reverse?: boolean;
}) {
  return (
    <div
      className="flex w-max animate-marquee items-center gap-6 whitespace-nowrap"
      style={{ animationDirection: reverse ? "reverse" : "normal" }}
    >
      {["a", "b"].map((copy) => (
        <div
          key={copy}
          aria-hidden={copy === "b"}
          className={cn(
            "flex items-center gap-6 font-mono text-sm tracking-[0.08em] text-foreground/50 uppercase",
            reverse && "text-foreground/25",
          )}
        >
          {items.map((item) => (
            <span key={`${copy}-${item}`} className="flex items-center gap-6">
              {item}
              <span className="text-accent/60">✳</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
