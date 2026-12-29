import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { PageIntro } from "@/components/layout/page-intro";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Ida Bagus Kevin Adiwiguna is a full-stack developer based in Mataram, Lombok, building high-performance web applications with Next.js, TypeScript, and clean architecture.",
};

const focus = [
  {
    index: "01",
    title: "Product engineering",
    description:
      "Designing and shipping complete web products — from information architecture and interface design to the APIs and data models behind them.",
  },
  {
    index: "02",
    title: "Scalable systems",
    description:
      "Building reliable backends with clear boundaries: PostgreSQL, Prisma, authentication, background workflows, and deployment pipelines.",
  },
  {
    index: "03",
    title: "Interface craft",
    description:
      "Careful typography, motion, and accessibility applied with restraint, so the software feels calm, fast, and intentional.",
  },
];

const stack = [
  { group: "Languages", items: "TypeScript · JavaScript · Python · Go · PHP · Dart" },
  { group: "Frontend", items: "React 19 · Next.js 16 · Tailwind CSS v4 · shadcn/ui · Framer Motion · Zustand" },
  { group: "Backend & Data", items: "Node.js · Express · NestJS · FastAPI · PostgreSQL · Prisma ORM · Supabase · Redis" },
  { group: "DevOps & Tools", items: "Git · Docker · AWS · Google Cloud · Cloudflare · Linux · GitHub Actions · Nginx" },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">
        <PageIntro
          index="About"
          label="Profile"
          title={
            <>
              Engineering with <span className="font-serif-italic">clarity.</span>
            </>
          }
          description="I'm Ida Bagus Kevin Adiwiguna — a full-stack developer focused on building high-performance, futuristic web applications with Next.js, TypeScript, and clean architecture."
        />

        {/* Bio */}
        <section className="border-b border-border">
          <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-16 sm:px-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:py-24">
            <Reveal>
              <div className="relative overflow-hidden rounded-[26px] border border-border bg-card p-3">
                <div className="relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-[18px] bg-secondary p-6">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-70"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
                      backgroundSize: "40px 40px",
                    }}
                  />
                  <span className="relative font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    Mataram · Lombok · ID
                  </span>
                  <div className="relative flex flex-col items-center">
                    <div className="grid h-36 w-36 place-items-center rounded-full border border-border bg-background">
                      <span className="font-serif-italic text-6xl leading-none text-primary">
                        KA
                      </span>
                    </div>
                    <p className="mt-5 text-[15px] font-medium tracking-tight">
                      Ida Bagus Kevin Adiwiguna
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Full-stack developer
                    </p>
                  </div>
                  <div className="relative flex items-center justify-between border-t border-border pt-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      Available for remote work
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <p className="eyebrow">
                <span className="eyebrow-index">01</span>
                <span aria-hidden="true">/</span>
                <span>Background</span>
              </p>
              <h2 className="display mt-5 text-3xl md:text-[2.6rem]">
                Building software that feels{" "}
                <span className="font-serif-italic">effortless.</span>
              </h2>
              <div className="article-body mt-6 max-w-2xl">
                <p>
                  I work across the full stack, but my favourite problems sit where
                  product thinking meets engineering: shaping a clear interface,
                  designing a dependable data model, and making the two work
                  together seamlessly.
                </p>
                <p>
                  My toolkit centres on Next.js, React, and TypeScript on the front
                  end, with Node.js, PostgreSQL, Prisma, and Supabase behind it. I
                  care about performance, accessibility, and code that stays easy
                  to change months after it ships.
                </p>
                <p>
                  Today I&apos;m based in Mataram, Lombok, Indonesia, and open to
                  freelance contracts, remote collaborations, and open-source
                  contributions.
                </p>
              </div>

              <blockquote className="mt-8 border-l-2 border-primary pl-5 font-serif-italic text-2xl leading-snug text-foreground">
                Good software is understood at a glance and trusted over time.
              </blockquote>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/work"
                  className="group inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-primary"
                >
                  See selected work
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href="mailto:me@kevinadiwiguna.dev"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-medium transition-colors hover:border-foreground/30"
                >
                  <Mail className="h-4 w-4 text-primary" />
                  me@kevinadiwiguna.dev
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Focus */}
        <section className="border-b border-border">
          <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 md:py-24">
            <Reveal>
              <p className="eyebrow">
                <span className="eyebrow-index">02</span>
                <span aria-hidden="true">/</span>
                <span>What I focus on</span>
              </p>
              <h2 className="display mt-5 max-w-2xl text-3xl md:text-[2.6rem]">
                Three threads, one <span className="font-serif-italic">practice.</span>
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {focus.map((item) => (
                <Reveal key={item.index} className="h-full">
                  <article className="flex h-full flex-col rounded-[22px] border border-border bg-card p-6 md:p-7">
                    <span className="font-serif-italic text-4xl text-primary">
                      {item.index}
                    </span>
                    <h3 className="mt-6 text-lg font-medium tracking-tight">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Stack + details */}
        <section>
          <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_0.8fr] md:gap-16 md:py-24">
            <div>
              <Reveal>
                <p className="eyebrow">
                  <span className="eyebrow-index">03</span>
                  <span aria-hidden="true">/</span>
                  <span>Tech stack</span>
                </p>
                <h2 className="display mt-5 text-3xl md:text-[2.6rem]">
                  Tools of the <span className="font-serif-italic">trade.</span>
                </h2>
              </Reveal>
              <dl className="mt-10 divide-y divide-border border-t border-border">
                {stack.map((row) => (
                  <div key={row.group} className="grid gap-1 py-5 sm:grid-cols-[160px_1fr] sm:gap-6">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground sm:pt-1">
                      {row.group}
                    </dt>
                    <dd className="text-[15px] leading-relaxed text-ink-soft">
                      {row.items}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <aside className="h-fit rounded-[22px] border border-border bg-card p-6 md:p-7">
              <p className="eyebrow">Details</p>
              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="text-xs text-muted-foreground">Based in</dt>
                  <dd className="mt-1 flex items-center gap-2 font-medium">
                    <MapPin className="h-4 w-4 text-primary" />
                    Mataram, Lombok, Indonesia
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Availability</dt>
                  <dd className="mt-1 font-medium">
                    Open to freelance &amp; remote work
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Elsewhere</dt>
                  <dd className="mt-2 flex flex-col gap-2">
                    {[
                      { label: "GitHub — KevinAdiwiguna", href: "https://github.com/KevinAdiwiguna" },
                      { label: "LinkedIn — kevinadiwiguna", href: "https://www.linkedin.com/in/kevinadiwiguna" },
                      { label: "X — @kepinkun112", href: "https://x.com/kepinkun112" },
                    ].map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-between gap-3 text-ink-soft transition-colors hover:text-primary"
                      >
                        {link.label}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
