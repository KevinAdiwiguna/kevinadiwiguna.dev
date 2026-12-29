"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/components/motion/gsap";

export function PageHero({
  index,
  label,
  title,
  description,
  meta,
}: {
  index: string;
  label: string;
  title: React.ReactNode;
  description: string;
  meta?: string[];
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(".page-hero-back", { opacity: 0, x: -14, duration: 0.55 })
        .from(
          ".page-hero-eyebrow",
          { opacity: 0, y: 12, duration: 0.55 },
          "-=0.3",
        )
        .fromTo(
          ".page-hero-title",
          { yPercent: 16, opacity: 0, clipPath: "inset(0 0 100% 0)" },
          {
            yPercent: 0,
            opacity: 1,
            clipPath: "inset(0 0 -14% 0)",
            duration: 1.05,
          },
          "-=0.4",
        )
        .from(
          ".page-hero-copy > *",
          { opacity: 0, y: 16, duration: 0.6, stagger: 0.08 },
          "-=0.65",
        );

      gsap.to(".page-hero-ghost", {
        xPercent: -12,
        yPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: ref },
  );

  return (
    <header
      ref={ref}
      className="relative overflow-hidden border-b border-line pt-14 pb-14 md:pt-20 md:pb-20"
    >
      <div
        aria-hidden
        className="page-hero-ghost pointer-events-none absolute -top-24 right-0 font-display text-[22vw] leading-none text-foreground/[0.025] uppercase select-none"
      >
        {label}
      </div>
      <div className="container-site relative">
        <Link
          href="/"
          className="page-hero-back group mb-10 inline-flex items-center gap-2 font-mono text-[0.58rem] tracking-[0.14em] text-muted uppercase transition-colors hover:text-accent"
        >
          <ArrowLeft className="size-3 transition-transform group-hover:-translate-x-0.5" />
          back to home
        </Link>

        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <div>
            <div className="page-hero-eyebrow mb-5 flex items-center gap-3 font-mono text-[0.6rem] tracking-[0.14em] text-muted uppercase">
              <span className="text-accent">{index}.</span>
              <span className="h-px w-8 bg-line-strong" />
              <span>{label}</span>
            </div>
            <h1 className="page-hero-title display-xl text-[clamp(3rem,8.5vw,8rem)] text-balance">
              {title}
            </h1>
          </div>
          <div className="page-hero-copy space-y-5">
            <p className="max-w-xl text-sm leading-relaxed text-muted md:text-base">
              {description}
            </p>
            {meta ? (
              <ul className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[0.55rem] tracking-[0.12em] text-muted uppercase">
                {meta.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="size-1 bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}
