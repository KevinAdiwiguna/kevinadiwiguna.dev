"use client";

import {
  ArrowDownRight,
  ArrowUpRight,
  Mail,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { LocalClock } from "@/components/layout/local-clock";
import { gsap, prefersReducedMotion, useGSAP } from "@/components/motion/gsap";
import { siteConfig } from "@/lib/content";

const headline = [
  "Building",
  "high-performance,",
  "futuristic",
  "web",
  "applications.",
];

const profiles = [
  { label: "GitHub", href: "https://github.com/kevinadiwiguna" },
  { label: "LinkedIn", href: "https://linkedin.com/in/kevinadiwiguna" },
  { label: "KitaCode", href: "https://kitacode.dev" },
  { label: "Email", href: `mailto:${siteConfig.email}` },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
      intro
        .from(".hero-meta", {
          opacity: 0,
          y: 14,
          duration: 0.75,
          stagger: 0.06,
        })
        .from(
          ".hero-word",
          { yPercent: 118, skewY: 4, duration: 1.15, stagger: 0.07 },
          "-=0.45",
        )
        .from(".hero-lede", { opacity: 0, y: 18, duration: 0.7 }, "-=0.72")
        .from(
          ".hero-cta > *",
          { opacity: 0, y: 16, duration: 0.65, stagger: 0.08 },
          "-=0.55",
        )
        .from(
          ".hero-card",
          { opacity: 0, y: 30, scale: 0.97, duration: 1.05 },
          "-=1.0",
        )
        .from(
          ".hero-profile",
          { opacity: 0, y: 10, duration: 0.5, stagger: 0.06 },
          "-=0.6",
        );

      // Scroll-scrubbed depth — one timeline / one ScrollTrigger instead of
      // four separate scrollers competing on each frame.
      const scrub = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      scrub
        .to(".hero-title", { yPercent: -8 }, 0)
        .to(".hero-card", { y: -46 }, 0)
        .to(".hero-outline", { xPercent: -16 }, 0)
        .to(".hero-fade", { opacity: 0 }, 0.45);

      // Subtle pointer parallax on the portrait card.
      const media = gsap.matchMedia();
      media.add("(pointer: fine)", () => {
        const section = ref.current;
        const card = section?.querySelector<HTMLElement>(".hero-card");
        if (!section || !card) return;

        const rotateY = gsap.quickTo(card, "rotationY", {
          duration: 0.9,
          ease: "power3.out",
        });
        const rotateX = gsap.quickTo(card, "rotationX", {
          duration: 0.9,
          ease: "power3.out",
        });

        const onMove = (event: PointerEvent) => {
          const rect = section.getBoundingClientRect();
          const nx = (event.clientX - rect.left) / rect.width - 0.5;
          const ny = (event.clientY - rect.top) / rect.height - 0.5;
          rotateY(nx * 8);
          rotateX(ny * -6);
        };
        const onLeave = () => {
          rotateY(0);
          rotateX(0);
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
      className="relative isolate overflow-hidden border-b border-line"
    >
      <div
        aria-hidden
        className="hero-outline pointer-events-none absolute top-[46%] left-0 z-0 -translate-y-1/2 font-display text-[21vw] leading-none font-semibold tracking-[-0.04em] whitespace-nowrap text-transparent opacity-[0.045] select-none [-webkit-text-stroke:1px_var(--foreground)]"
      >
        full-stack engineer
      </div>

      <div className="container-site relative z-10 pt-10 pb-12 md:pt-14 md:pb-16">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p className="hero-meta eyebrow">
            <span className="eyebrow-dot" />
            <span>{siteConfig.name}</span>
            <span aria-hidden className="hidden text-line-strong sm:inline">
              /
            </span>
            <span className="hidden normal-case tracking-[0.08em] text-foreground/70 sm:inline">
              {siteConfig.role}
            </span>
          </p>
          <p className="hero-meta inline-flex flex-wrap items-center gap-2 text-xs text-muted">
            <LocalClock />
            <span aria-hidden className="text-line-strong">
              /
            </span>
            <span>{siteConfig.location}</span>
          </p>
        </div>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <p className="hero-meta eyebrow mb-6">
              <span className="eyebrow-dot" />
              Full-stack software engineer
              <span aria-hidden className="text-line-strong">
                /
              </span>
              <span className="text-foreground/75">
                Cybersecurity enthusiast
              </span>
            </p>

            <h1 className="hero-title display text-[clamp(2.2rem,6.2vw,5rem)]">
              {headline.map((word) => (
                <span
                  key={word}
                  className="mr-[0.24em] inline-block overflow-hidden pb-[0.08em] align-bottom"
                >
                  <span
                    className={`hero-word inline-block ${
                      word === "futuristic"
                        ? "font-serif-italic text-accent"
                        : ""
                    }`}
                  >
                    {word}
                  </span>
                </span>
              ))}
            </h1>

            <p className="hero-lede mt-6 max-w-xl text-base leading-relaxed text-foreground/70 md:text-[17px]">
              I&apos;m {siteConfig.name} — a full-stack engineer building
              high-performance, futuristic web applications with Next.js,
              TypeScript, and clean architecture. I care about scalable systems,
              thoughtful interfaces, and{" "}
              <span className="font-medium text-foreground">cybersecurity</span>{" "}
              — from secure-by-default code to responsible vulnerability
              disclosure.
            </p>

            <div className="hero-cta mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/projects"
                data-cursor
                data-cursor-label="open"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                View projects
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <a
                href="#contact"
                data-cursor
                data-cursor-label="talk"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-6 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                Get in touch
                <ArrowDownRight className="size-4" />
              </a>
            </div>

            <div className="hero-fade mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
              <span className="inline-flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-accent" />
                Available for remote work
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="size-4 text-accent" />
                {siteConfig.location}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/50 px-3 py-1 text-xs text-foreground/80">
                <ShieldCheck className="size-3.5 text-accent" />
                Cybersecurity &amp; bug bounty
              </span>
            </div>
          </div>

          <div className="hero-card relative mx-auto w-full max-w-sm [transform-style:preserve-3d] lg:mx-0 lg:max-w-none">
            <div className="relative overflow-hidden rounded-[28px] border border-line bg-surface p-3">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-surface-2">
                <Image
                  src="/portrait.jpg"
                  alt={`Portrait of ${siteConfig.name}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/10 to-transparent" />
                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 font-mono text-[0.58rem] tracking-[0.14em] text-foreground/70 uppercase">
                  <span>Portraits / 2026</span>
                  <span>UTC+8</span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-base font-medium tracking-tight text-foreground">
                    {siteConfig.name}
                  </p>
                  <p className="mt-1 text-xs text-foreground/65">
                    Full-stack developer · Mataram, ID
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-line">
        <div className="container-site grid grid-cols-2 lg:grid-cols-4">
          {profiles.map((profile) => (
            <a
              key={profile.label}
              href={profile.href}
              target={profile.href.startsWith("http") ? "_blank" : undefined}
              rel={profile.href.startsWith("http") ? "noreferrer" : undefined}
              className="hero-profile group flex items-center justify-between gap-3 border-line py-4 pr-4 text-sm text-foreground/75 transition-colors even:border-l even:pl-4 hover:text-foreground lg:border-l lg:border-l-line lg:px-5 lg:first:border-l-0 lg:first:pl-0 [&:nth-child(n+3)]:border-t [&:nth-child(n+3)]:border-line lg:[&:nth-child(n+3)]:border-t-0"
            >
              <span className="flex items-center gap-3">
                {profile.label === "Email" ? (
                  <Mail className="size-4 text-accent" />
                ) : (
                  <span className="size-1.5 rounded-full bg-accent/70" />
                )}
                {profile.label}
              </span>
              <ArrowUpRight className="size-3.5 text-muted transition-colors group-hover:text-accent" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
