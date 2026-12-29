"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
  useGSAP,
} from "@/components/motion/gsap";
import { formatMonth } from "@/lib/content";
import type { ExperienceView } from "@/lib/data/experiences";
import { cn } from "@/lib/utils";

export function ExperienceTimeline({
  experiences,
}: {
  experiences: ExperienceView[];
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const activeNumberRef = useRef<HTMLSpanElement>(null);
  const activeMetaRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const activeExperience = experiences[active] ?? experiences[0];

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const media = gsap.matchMedia();

      media.add("(min-width: 1024px)", () => {
        if (pinRef.current && wrapRef.current) {
          ScrollTrigger.create({
            trigger: wrapRef.current,
            start: "top 120px",
            end: "bottom bottom-=100",
            pin: pinRef.current,
            pinSpacing: false,
          });
        }
      });

      itemRefs.current.forEach((element, index) => {
        if (!element) return;

        gsap.from(element, {
          opacity: 0,
          y: 36,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 82%",
            once: true,
          },
        });

        ScrollTrigger.create({
          trigger: element,
          start: "top 55%",
          end: "bottom 45%",
          onEnter: () => setActive(index),
          onEnterBack: () => setActive(index),
        });
      });

      if (progressRef.current && wrapRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleY: 0, transformOrigin: "top center" },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: wrapRef.current,
              start: "top 60%",
              end: "bottom bottom",
              scrub: 0.4,
            },
          },
        );
      }

      return () => media.revert();
    },
    { scope: wrapRef },
  );

  // Flip the active entry inside the pinned index panel whenever the
  // scroll position moves to a different role.
  // biome-ignore lint/correctness/useExhaustiveDependencies: re-run the flip animation when active changes
  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (!activeNumberRef.current || !activeMetaRef.current) return;

    gsap.fromTo(
      activeNumberRef.current,
      { yPercent: 55, opacity: 0, skewY: 5 },
      {
        yPercent: 0,
        opacity: 1,
        skewY: 0,
        duration: 0.55,
        ease: "expo.out",
        overwrite: true,
      },
    );
    gsap.fromTo(
      activeMetaRef.current,
      { y: 10, opacity: 0.15 },
      {
        y: 0,
        opacity: 1,
        duration: 0.45,
        ease: "power3.out",
        overwrite: true,
      },
    );
  }, [active]);

  return (
    <div
      ref={wrapRef}
      className="relative grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16"
    >
      <div ref={pinRef} className="self-start lg:pt-4">
        <div className="relative overflow-hidden rounded-sm border border-line bg-surface/50 p-6 md:p-8">
          <div className="flex items-center justify-between font-mono text-[0.55rem] tracking-[0.14em] text-muted uppercase">
            <span>timeline.active</span>
            <span className="text-accent">
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(experiences.length).padStart(2, "0")}
            </span>
          </div>

          <div className="mt-8 flex items-start gap-6 overflow-hidden">
            <span
              ref={activeNumberRef}
              className="font-display text-[clamp(3.5rem,7vw,6rem)] leading-none text-accent"
            >
              {String(active + 1).padStart(2, "0")}
            </span>
            <div ref={activeMetaRef} className="min-w-0 pt-2">
              <p className="font-mono text-[0.58rem] tracking-[0.14em] text-muted uppercase">
                currently viewing
              </p>
              <p className="mt-1 text-lg leading-tight font-medium">
                {activeExperience?.company}
              </p>
              <p className="mt-1 font-mono text-[0.6rem] tracking-[0.08em] text-muted">
                {activeExperience?.role}
              </p>
            </div>
          </div>

          <div className="mt-8 flex gap-6">
            <div className="relative h-40 w-px bg-line">
              <div
                ref={progressRef}
                className="absolute inset-0 origin-top bg-accent"
                style={{ transform: "scaleY(0)" }}
              />
            </div>
            <div className="flex-1 space-y-2.5 font-mono text-[0.55rem] tracking-[0.1em] text-muted uppercase">
              {experiences.map((experience, index) => (
                <button
                  key={experience.id}
                  type="button"
                  onClick={() => {
                    itemRefs.current[index]?.scrollIntoView({
                      behavior: "smooth",
                      block: "center",
                    });
                  }}
                  className={cn(
                    "flex w-full items-center gap-3 text-left transition-colors hover:text-foreground",
                    index === active && "text-accent",
                  )}
                >
                  <span className="w-5 shrink-0 opacity-60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="truncate">{experience.company}</span>
                </button>
              ))}
            </div>
          </div>

          <p className="mt-8 border-t border-line pt-4 font-mono text-[0.55rem] leading-relaxed tracking-[0.08em] text-muted/70 uppercase">
            $ cat ./history
            <br />
            <span className="text-accent">↳</span> scrolling through{" "}
            {experiences.length} entries
          </p>
        </div>
      </div>

      <div className="relative space-y-5">
        <div
          aria-hidden
          className="absolute top-2 bottom-2 left-[7px] w-px bg-line md:left-[9px]"
        />
        {experiences.map((experience, index) => (
          <div
            key={experience.id}
            ref={(node) => {
              itemRefs.current[index] = node;
            }}
            className="relative pl-8 md:pl-10"
          >
            <span
              aria-hidden
              className={cn(
                "absolute top-6 left-0 z-10 size-[15px] rounded-full border-2 border-background transition-colors md:size-[19px]",
                index === active ? "bg-accent" : "bg-line-strong",
              )}
            />
            <article
              className={cn(
                "rounded-sm border p-5 transition-colors duration-300 md:p-6",
                index === active
                  ? "border-accent/30 bg-surface/80"
                  : "border-line bg-surface/40",
              )}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <h3 className="text-base font-medium tracking-tight md:text-lg">
                    {experience.role}
                  </h3>
                  <p className="mt-0.5 font-mono text-[0.62rem] tracking-[0.08em] text-accent">
                    @ {experience.company}
                  </p>
                </div>
                <div className="text-right font-mono text-[0.55rem] tracking-[0.1em] text-muted uppercase">
                  <p>
                    {formatMonth(experience.startDate)} —{" "}
                    {experience.current
                      ? "now"
                      : experience.endDate
                        ? formatMonth(experience.endDate)
                        : "—"}
                  </p>
                  <p className="mt-0.5 text-muted/60">
                    {experience.location ?? "remote"}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted">
                {experience.description}
              </p>

              {experience.highlights.length > 0 ? (
                <ul className="mt-4 space-y-1.5">
                  {experience.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-2 font-mono text-[0.62rem] leading-relaxed tracking-[0.02em] text-muted/80"
                    >
                      <span className="text-accent">↳</span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              ) : null}

              <div className="mt-5 flex items-center justify-between border-t border-line pt-3">
                <span className="font-mono text-[0.52rem] tracking-[0.12em] text-muted/60 uppercase">
                  {experience.current ? "status: active" : "status: archived"}
                </span>
                {experience.url ? (
                  <a
                    href={experience.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[0.55rem] tracking-[0.1em] text-muted uppercase transition-colors hover:text-accent"
                  >
                    visit
                    <ArrowUpRight className="size-3" />
                  </a>
                ) : null}
              </div>
            </article>
          </div>
        ))}
      </div>
    </div>
  );
}
