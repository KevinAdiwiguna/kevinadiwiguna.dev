"use client";

import { ArrowUpRight, Mail } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/components/motion/gsap";
import { Marquee } from "@/components/motion/marquee";
import { navItems, siteConfig } from "@/lib/content";

const STACK = [
  "Next.js",
  "TypeScript",
  "PostgreSQL",
  "Prisma",
  "Three.js",
  "GSAP",
];

export function SiteFooter() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const tl = gsap.timeline({
        defaults: { ease: "expo.out" },
        scrollTrigger: {
          trigger: ref.current,
          start: "top 84%",
          once: true,
        },
      });

      tl.from(".footer-kicker", { opacity: 0, y: 12, duration: 0.5 })
        .fromTo(
          ".footer-title",
          { yPercent: 24, opacity: 0, clipPath: "inset(0 0 100% 0)" },
          {
            yPercent: 0,
            opacity: 1,
            clipPath: "inset(0 0 -14% 0)",
            duration: 0.95,
          },
          "-=0.25",
        )
        .from(
          ".footer-link",
          { opacity: 0, y: 16, duration: 0.5, stagger: 0.03 },
          "-=0.62",
        )
        .from(".footer-marquee", { opacity: 0, y: 22, duration: 0.75 }, "-=0.5")
        .from(".footer-bottom", { opacity: 0, duration: 0.5 }, "-=0.4");
    },
    { scope: ref },
  );

  return (
    <footer ref={ref} className="relative border-t border-line">
      <div className="container-site py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-6">
            <p className="footer-kicker eyebrow">
              <span className="eyebrow-dot" />
              Next move
            </p>
            <h2 className="footer-title display-xl text-[clamp(2.8rem,7vw,6rem)]">
              Let&apos;s build
              <br />
              <span className="font-serif-italic text-accent">something</span>{" "}
              real.
            </h2>
            <a
              href={`mailto:${siteConfig.email}`}
              data-cursor
              data-cursor-label="email"
              className="group inline-flex items-center gap-3 border-b border-line-strong pb-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
            >
              <Mail className="size-4 text-accent" />
              {siteConfig.email}
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <div className="grid gap-10 sm:grid-cols-2">
            <div>
              <p className="font-mono text-[0.62rem] tracking-[0.16em] text-muted uppercase">
                Sections
              </p>
              <ul className="mt-4 space-y-2.5">
                {navItems.map((item) => (
                  <li key={item.index}>
                    <Link
                      href={item.href}
                      className="footer-link text-sm text-foreground/70 transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[0.62rem] tracking-[0.16em] text-muted uppercase">
                Elsewhere
              </p>
              <ul className="mt-4 space-y-2.5">
                {siteConfig.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-link inline-flex items-center gap-1.5 text-sm text-foreground/70 transition-colors hover:text-foreground"
                    >
                      {social.label}
                      <ArrowUpRight className="size-3.5 text-muted" />
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="footer-link inline-flex items-center gap-1.5 text-sm text-foreground/70 transition-colors hover:text-foreground"
                  >
                    Email
                    <ArrowUpRight className="size-3.5 text-muted" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-marquee mt-14 overflow-hidden border-y border-line py-5">
          <Marquee copyClassName="gap-8 pr-8" speed={30}>
            {STACK.map((item) => (
              <span
                key={item}
                className="flex items-center gap-8 text-2xl font-medium tracking-[-0.02em] whitespace-nowrap text-foreground/20 md:text-3xl"
              >
                {item}
                <span className="size-1.5 rounded-full bg-accent/50" />
              </span>
            ))}
          </Marquee>
        </div>

        <div className="footer-bottom mt-8 flex flex-col gap-3 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {siteConfig.shortName} — built in Lombok, Indonesia.</p>
          <p className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-accent" />
            Available for remote work
          </p>
        </div>
      </div>
    </footer>
  );
}
