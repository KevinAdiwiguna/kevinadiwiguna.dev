import { ArrowUpRight, Briefcase, Code2, Mail } from "lucide-react";
import Link from "next/link";
import { navItems, siteConfig } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="relative border-t border-line bg-surface/30">
      <div className="container-site py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-6">
            <p className="terminal-line">{"// next move"}</p>
            <h2 className="display-xl text-[clamp(3.4rem,9vw,8.5rem)]">
              Let&apos;s build
              <br />
              <span className="text-accent">something</span> real.
            </h2>
            <a
              href={`mailto:${siteConfig.email}`}
              data-cursor
              data-cursor-label="email"
              className="group inline-flex items-center gap-3 border-b border-line-strong pb-2 font-mono text-sm tracking-[0.06em] transition-colors hover:border-accent hover:text-accent"
            >
              {siteConfig.email}
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:justify-items-end">
            <div className="space-y-4">
              <p className="terminal-line">index</p>
              <ul className="space-y-2.5">
                {navItems.map((item) => (
                  <li key={item.index}>
                    <Link
                      href={item.href}
                      className="group flex items-baseline gap-2 font-mono text-[0.68rem] tracking-[0.08em] text-muted transition-colors hover:text-foreground"
                    >
                      <span className="text-[0.55rem] opacity-50">
                        {item.index}
                      </span>
                      <span className="group-hover:text-accent">
                        {item.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <p className="terminal-line">interfaces</p>
              <ul className="space-y-2.5">
                {siteConfig.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 font-mono text-[0.68rem] tracking-[0.08em] text-muted transition-colors hover:text-foreground"
                    >
                      {social.label === "GitHub" ? (
                        <Code2 className="size-3.5" />
                      ) : social.label === "LinkedIn" ? (
                        <Briefcase className="size-3.5" />
                      ) : (
                        <ArrowUpRight className="size-3.5" />
                      )}
                      {social.label.toLowerCase()}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex items-center gap-2 font-mono text-[0.68rem] tracking-[0.08em] text-muted transition-colors hover:text-foreground"
                  >
                    <Mail className="size-3.5" />
                    email
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 overflow-hidden border-y border-line py-5">
          <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
            {["a", "b"].map((copy) => (
              <div
                key={copy}
                className="flex items-center gap-8 font-display text-3xl tracking-wide text-foreground/20 uppercase md:text-5xl"
                aria-hidden={copy === "b"}
              >
                <span>Next.js</span>
                <span className="text-accent/40">✳</span>
                <span>TypeScript</span>
                <span className="text-accent/40">✳</span>
                <span>PostgreSQL</span>
                <span className="text-accent/40">✳</span>
                <span>Prisma</span>
                <span className="text-accent/40">✳</span>
                <span>Three.js</span>
                <span className="text-accent/40">✳</span>
                <span>GSAP</span>
                <span className="text-accent/40">✳</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 font-mono text-[0.58rem] tracking-[0.12em] text-muted uppercase sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {siteConfig.shortName} — built in Lombok, Indonesia.</p>
          <p className="flex items-center gap-2">
            <span className="size-1.5 animate-pulse-dot rounded-full bg-accent" />
            all systems operational — v2.0.0_prod
          </p>
        </div>
      </div>
    </footer>
  );
}
