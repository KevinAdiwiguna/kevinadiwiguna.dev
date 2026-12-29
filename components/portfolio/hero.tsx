"use client";
import { useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.72-1.54-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 2.87-.39c.97 0 1.95.13 2.87.39 2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.76.11 3.05.73.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6.5 0h3.8v1.71h.05c.53-.95 1.83-1.96 3.77-1.96 4.03 0 4.78 2.5 4.78 5.76V21h-4v-5.6c0-1.34-.02-3.06-1.9-3.06-1.9 0-2.2 1.45-2.2 2.96V21h-4V9Z" />
    </svg>
  );
}

const profiles = [
  { label: "GitHub", handle: "KevinAdiwiguna", href: "https://github.com/KevinAdiwiguna" },
  { label: "LinkedIn", handle: "in/kevinadiwiguna", href: "https://www.linkedin.com/in/kevinadiwiguna" },
  { label: "X", handle: "@kepinkun112", href: "https://x.com/kepinkun112" },
  { label: "Email", handle: "me@kevinadiwiguna.dev", href: "mailto:me@kevinadiwiguna.dev" },
];

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from(".hero-meta", { y: 14, opacity: 0, duration: 0.6 })
          .from(".hero-title", { y: 26, opacity: 0, duration: 0.85 }, "-=0.35")
          .from(".hero-lede", { y: 18, opacity: 0, duration: 0.7 }, "-=0.5")
          .from(".hero-cta", { y: 14, opacity: 0, duration: 0.6 }, "-=0.45")
          .from(".hero-card", { y: 24, opacity: 0, scale: 0.985, duration: 0.9 }, "-=0.85")
          .from(".hero-profile", { y: 10, opacity: 0, duration: 0.5, stagger: 0.06 }, "-=0.5");
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="mx-auto max-w-[1320px] px-5 pb-10 pt-12 sm:px-8 md:pb-14 md:pt-20">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 md:mb-14">
          <p className="hero-meta eyebrow">
            <span className="eyebrow-dot" />
            Full-stack developer
            <span aria-hidden="true" className="text-border">/</span>
            <span className="normal-case tracking-[0.08em] text-ink-soft">
              Mataram, Lombok, Indonesia
            </span>
          </p>
          <p className="hero-meta inline-flex items-center gap-2 text-xs text-muted-foreground">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-primary/40" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Available for remote work
          </p>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div>
            <h1 className="hero-title display text-[clamp(2.6rem,6.1vw,5rem)]">
              Building high-performance,{" "}
              <span className="font-serif-italic text-primary">futuristic</span>{" "}
              web applications.
            </h1>
            <p className="hero-lede mt-7 max-w-xl text-[17px] leading-relaxed text-ink-soft">
              I&apos;m Ida Bagus Kevin Adiwiguna — a full-stack developer crafting
              scalable systems, thoughtful interfaces, and reliable infrastructure
              with Next.js, TypeScript, and clean architecture.
            </p>

            <div className="hero-cta mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="/work"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-colors hover:bg-primary"
              >
                View selected work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/#contact"
                className="inline-flex h-12 items-center rounded-full border border-border bg-card px-6 text-sm font-medium text-foreground transition-colors hover:border-foreground/30"
              >
                Get in touch
              </Link>
            </div>
          </div>

          <div className="hero-card relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
            <div className="relative overflow-hidden rounded-[28px] border border-border bg-card p-3">
              <div className="relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-[20px] bg-secondary p-6">
                {/* hairline grid */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-70"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(32,33,36,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(32,33,36,0.045) 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                  }}
                />
                {/* concentric rings */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/15"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 h-[56%] w-[56%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/20"
                />

                <div className="relative flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    Portraits / 2026
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    UTC+8
                  </span>
                </div>

                <div className="relative flex flex-col items-center text-center">
                  <div className="grid h-32 w-32 place-items-center rounded-full border border-border bg-background shadow-[0_1px_0_rgba(32,33,36,0.04)] sm:h-36 sm:w-36">
                    <span className="font-serif-italic text-6xl leading-none text-primary">
                      KA
                    </span>
                  </div>
                  <p className="mt-5 text-[15px] font-medium tracking-tight">
                    Ida Bagus Kevin Adiwiguna
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Full-stack developer · Mataram, ID
                  </p>
                </div>

                <div className="relative flex items-center justify-between border-t border-border pt-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    Open to collaborations
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Profile strip */}
      <div className="border-y border-border bg-card/60">
        <div className="mx-auto grid max-w-[1320px] grid-cols-2 gap-px px-5 sm:px-8 lg:grid-cols-4">
          {profiles.map((p) => (
            <a
              key={p.label}
              href={p.href}
              target={p.href.startsWith("http") ? "_blank" : undefined}
              rel={p.href.startsWith("http") ? "noreferrer" : undefined}
              className="hero-profile group flex items-center justify-between gap-3 border-b border-border px-2 py-4 transition-colors last:border-b-0 even:border-l lg:border-b-0 lg:border-l lg:first:border-l-0 lg:px-6"
            >
              <span className="flex items-center gap-3">
                {p.label === "GitHub" && <GithubIcon className="h-4 w-4 text-muted-foreground" />}
                {p.label === "LinkedIn" && <LinkedinIcon className="h-4 w-4 text-muted-foreground" />}
                {p.label === "X" && (
                  <span className="grid h-4 w-4 place-items-center text-[11px] font-semibold text-muted-foreground">
                    𝕏
                  </span>
                )}
                {p.label === "Email" && <Mail className="h-4 w-4 text-muted-foreground" />}
                <span className="hidden text-sm font-medium sm:inline">{p.label}</span>
                <span className="truncate text-xs text-muted-foreground">
                  {p.handle}
                </span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
