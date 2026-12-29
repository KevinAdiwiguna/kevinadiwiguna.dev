"use client";

import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { LocalClock } from "@/components/layout/local-clock";
import { gsap, prefersReducedMotion, useGSAP } from "@/components/motion/gsap";
import { AsciiPortrait } from "@/components/visuals/ascii-portrait";
import { siteConfig } from "@/lib/content";

const nameLines = ["Ida Bagus", "Kevin", "Adiwiguna"];

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
      intro
        .from(".hero-meta", { opacity: 0, y: 14, duration: 0.8, stagger: 0.06 })
        .from(
          ".hero-line-inner",
          {
            yPercent: 118,
            skewY: 4,
            rotate: 1.5,
            duration: 1.25,
            stagger: 0.09,
          },
          "-=0.5",
        )
        .from(
          ".hero-bottom > *",
          { opacity: 0, y: 22, duration: 0.75, stagger: 0.09 },
          "-=0.78",
        )
        .from(
          ".hero-outline",
          { opacity: 0, scale: 1.04, duration: 1.4 },
          0.15,
        );

      // Scroll-scrubbed depth: headline lifts and scales down while the
      // outline drifts in the opposite direction.
      gsap.to(".hero-display", {
        yPercent: -11,
        scale: 0.965,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".hero-outline", {
        xPercent: -18,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".hero-fade", {
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "30% top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".hero-bottom", {
        y: -26,
        opacity: 0.35,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "55% top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Subtle pointer parallax on fine pointers only.
      const media = gsap.matchMedia();
      media.add("(pointer: fine)", () => {
        const section = ref.current;
        if (!section) return;

        const display = section.querySelector<HTMLElement>(".hero-display");
        const outline = section.querySelector<HTMLElement>(".hero-outline");
        if (!display || !outline) return;

        const displayX = gsap.quickTo(display, "x", {
          duration: 0.9,
          ease: "power3.out",
        });
        const outlineY = gsap.quickTo(outline, "y", {
          duration: 1.1,
          ease: "power3.out",
        });

        const onMove = (event: PointerEvent) => {
          const rect = section.getBoundingClientRect();
          const nx = (event.clientX - rect.left) / rect.width - 0.5;
          const ny = (event.clientY - rect.top) / rect.height - 0.5;
          displayX(nx * -18);
          outlineY(ny * 26);
        };

        const onLeave = () => {
          displayX(0);
          outlineY(0);
        };

        section.addEventListener("pointermove", onMove, { passive: true });
        section.addEventListener("pointerleave", onLeave);

        return () => {
          section.removeEventListener("pointermove", onMove);
          section.removeEventListener("pointerleave", onLeave);
        };
      });

      return () => media.revert();
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="top"
      className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-hidden pt-6 pb-8 md:pt-10"
    >
      <AsciiPortrait />

      <div
        aria-hidden
        className="hero-outline pointer-events-none absolute top-[38%] left-0 z-0 -translate-y-1/2 whitespace-nowrap font-display text-[26vw] leading-none text-transparent uppercase opacity-[0.05] [-webkit-text-stroke:1px_var(--foreground)]"
      >
        fullstack engineer
      </div>

      <div className="container-site relative z-10 flex items-center justify-between gap-6">
        <div className="hero-meta flex items-center gap-2 font-mono text-[0.58rem] tracking-[0.16em] text-muted uppercase">
          <span className="size-1.5 animate-pulse-dot rounded-full bg-accent" />
          whoami
          <span className="text-line-strong">/</span>
          <span className="text-foreground/80">v2.0.0_prod</span>
        </div>
        <div className="hero-meta hidden items-center gap-2 font-mono text-[0.58rem] tracking-[0.16em] text-muted uppercase sm:flex">
          <LocalClock />
          <span className="text-line-strong">/</span>
          <span>idx 01—08</span>
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[65%] bg-gradient-to-t from-background via-background/80 to-transparent"
      />

      <div className="container-site relative z-10 mt-10 md:mt-0">
        <h1 className="sr-only">
          Ida Bagus Kevin Adiwiguna — Full-Stack Software Engineer &amp; Web
          Developer
        </h1>
        <div
          aria-hidden
          className="hero-display select-none font-display text-[clamp(3.7rem,12.3vw,13.5rem)] leading-[0.78] tracking-[-0.02em] uppercase"
        >
          {nameLines.map((line, index) => (
            <div
              key={line}
              className={`hero-line hero-line-${index + 1} overflow-hidden ${
                index === 1 ? "pl-[7vw] md:pl-[12vw]" : ""
              }`}
            >
              <div className="hero-line-inner flex items-baseline gap-[2vw]">
                <span
                  className={
                    index === 1
                      ? "text-transparent [-webkit-text-stroke:1.5px_var(--accent)]"
                      : ""
                  }
                >
                  {line}
                </span>
                {index === 2 ? (
                  <span className="hidden font-mono text-[0.9vw] tracking-[0.18em] text-accent md:inline">
                    /dev
                  </span>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-bottom container-site relative z-10 mt-10 grid gap-8 border-t border-line pt-6 md:mt-0 md:grid-cols-[1.2fr_1fr_auto] md:items-end">
        <div className="space-y-3">
          <p className="font-mono text-[0.62rem] tracking-[0.18em] text-accent uppercase">
            {siteConfig.role}
          </p>
          <p className="hero-fade max-w-md text-sm leading-relaxed text-muted">
            {siteConfig.bio}
          </p>
        </div>

        <div className="space-y-2.5 font-mono text-[0.6rem] tracking-[0.1em] uppercase">
          <p className="flex items-start gap-2 text-muted">
            <span className="mt-1 size-1.5 shrink-0 animate-pulse-dot rounded-full bg-accent" />
            <span className="text-foreground/90">
              available for remote work
              <span className="block pt-1 text-[0.56rem] leading-relaxed tracking-[0.08em] text-muted normal-case">
                Open to freelance contracts &amp; open-source / community
                contributions
              </span>
            </span>
          </p>
          <p className="flex items-center gap-2 text-muted">
            <MapPin className="size-3" />
            {siteConfig.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 md:justify-end">
          <Link
            href="/projects"
            data-cursor
            data-cursor-label="open"
            className="group inline-flex h-11 items-center gap-2 bg-accent px-5 font-mono text-[0.62rem] tracking-[0.14em] text-accent-foreground uppercase transition-colors hover:bg-foreground"
          >
            view projects
            <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          <a
            href="#contact"
            data-cursor
            data-cursor-label="talk"
            className="group inline-flex h-11 items-center gap-2 border border-line-strong px-5 font-mono text-[0.62rem] tracking-[0.14em] text-foreground uppercase transition-colors hover:border-accent hover:text-accent"
          >
            contact
            <ArrowDownRight className="size-3.5 transition-transform group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute right-4 bottom-28 z-0 hidden rotate-90 items-center gap-3 font-mono text-[0.55rem] tracking-[0.2em] text-muted uppercase xl:flex"
      >
        <span>scroll to decode</span>
        <span className="h-10 w-px bg-line-strong" />
      </div>
    </section>
  );
}
