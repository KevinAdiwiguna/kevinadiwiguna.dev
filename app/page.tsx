import Link from "next/link";
import {
  ArrowUpRight,
  Cloud,
  Code2,
  Database,
  Layers,
  Mail,
  MapPin,
} from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { HeroSection } from "@/components/portfolio/hero";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { ProjectPreview } from "@/components/projects/project-preview";
import { Reveal } from "@/components/ui/reveal";
import { fallbackArticles, fallbackProjects } from "@/lib/content/fallback";

const capabilities = [
  {
    index: "01",
    title: "Languages",
    icon: Code2,
    skills: "TypeScript, JavaScript, Python, Go, PHP, Dart",
  },
  {
    index: "02",
    title: "Frontend",
    icon: Layers,
    skills: "React 19, Next.js 16, Tailwind CSS v4, shadcn/ui, Framer Motion, Zustand",
  },
  {
    index: "03",
    title: "Backend & Data",
    icon: Database,
    skills: "Node.js, Express, NestJS, FastAPI, PostgreSQL, Prisma ORM, Supabase, Redis",
  },
  {
    index: "04",
    title: "DevOps & Tools",
    icon: Cloud,
    skills: "Git, Docker, AWS, Google Cloud, Cloudflare, Linux, GitHub Actions, Nginx",
  },
];

const projects = fallbackProjects;
const articles = fallbackArticles;

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />

      <main className="flex-1">
        <HeroSection />

        {/* 01 — Expertise */}
        <section id="expertise" className="border-b border-border">
          <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 md:py-28">
            <Reveal>
              <SectionHeading
                index="01"
                label="Expertise"
                title={
                  <>
                    Technical <span className="font-serif-italic">expertise.</span>
                  </>
                }
                description="Four disciplines, one practice — designing and shipping complete products from interface to infrastructure."
              />
            </Reveal>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {capabilities.map((cap) => {
                const Icon = cap.icon;
                return (
                  <Reveal key={cap.title} className="h-full">
                    <article className="group flex h-full flex-col rounded-[22px] border border-border bg-card p-6 transition-colors hover:border-foreground/20 md:p-7">
                      <div className="flex items-center justify-between">
                        <span className="grid h-10 w-10 place-items-center rounded-full border border-border bg-background text-primary">
                          <Icon className="h-4.5 w-4.5" />
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                          {cap.index}
                        </span>
                      </div>
                      <h3 className="mt-8 text-lg font-medium tracking-tight">
                        {cap.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {cap.skills}
                      </p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 02 — Selected work */}
        <section id="work" className="border-b border-border">
          <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 md:py-28">
            <Reveal>
              <SectionHeading
                index="02"
                label="Selected work"
                title={
                  <>
                    Work with a <span className="font-serif-italic">point of view.</span>
                  </>
                }
                description="Projects spanning full-stack platforms, computer vision, spatial computing, and business software."
                action={{ href: "/work", label: "All projects" }}
              />
            </Reveal>

            <div className="mt-14 space-y-16 md:space-y-24">
              {projects.map((project, i) => {
                const flipped = i % 2 === 1;
                return (
                  <Reveal key={project.slug}>
                    <article className="grid items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
                      <Link
                        href={`/work/${project.slug}`}
                        className={`group block ${flipped ? "md:order-2" : ""}`}
                        aria-label={`${project.title} case study`}
                      >
                        <ProjectPreview
                          index={project.index}
                          title={project.title}
                          category={project.category}
                          year={project.year}
                          tone={project.tone}
                          className="transition-transform duration-500 group-hover:-translate-y-1"
                        />
                      </Link>

                      <div className={flipped ? "md:order-1" : ""}>
                        <p className="eyebrow">
                          <span className="eyebrow-index">{project.index}</span>
                          <span aria-hidden="true">/</span>
                          <span>{project.category}</span>
                        </p>
                        <h3 className="mt-4 text-2xl font-semibold leading-tight tracking-[-0.03em] sm:text-[1.85rem]">
                          <Link
                            href={`/work/${project.slug}`}
                            className="transition-colors hover:text-primary"
                          >
                            {project.title}
                          </Link>
                        </h3>
                        <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
                          {project.description}
                        </p>
                        <div className="mt-6 flex flex-wrap gap-2">
                          {project.tech.map((t) => (
                            <span
                              key={t}
                              className="rounded-full border border-border bg-card px-3 py-1 text-xs text-ink-soft"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        <Link
                          href={`/work/${project.slug}`}
                          className="group mt-7 inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
                        >
                          Read case study
                          <span className="grid h-7 w-7 place-items-center rounded-full border border-border transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </Link>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 03 — Writing */}
        <section id="writing" className="border-b border-border">
          <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 md:py-28">
            <Reveal>
              <SectionHeading
                index="03"
                label="Writing"
                title={
                  <>
                    Notes on <span className="font-serif-italic">craft &amp; systems.</span>
                  </>
                }
                description="Occasional essays on architecture, security, and building reliable software."
                action={{ href: "/writing", label: "All articles" }}
              />
            </Reveal>

            <ul className="mt-12 border-t border-border">
              {articles.map((art, i) => (
                <Reveal key={art.title}>
                  <li>
                    <Link
                      href={`/writing/${art.slug}`}
                      className="group grid gap-4 border-b border-border py-7 transition-colors md:grid-cols-[88px_1fr_auto] md:items-start md:gap-8"
                    >
                      <span className="font-serif-italic text-2xl text-muted-foreground">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="max-w-3xl">
                        <p className="eyebrow">
                          <span className="eyebrow-index">{art.category}</span>
                          <span aria-hidden="true">/</span>
                          <span>{art.date}</span>
                          <span aria-hidden="true">/</span>
                          <span>{art.readingTime} min read</span>
                        </p>
                        <h3 className="mt-3 text-xl font-medium leading-snug tracking-[-0.02em] transition-colors group-hover:text-primary sm:text-[1.35rem]">
                          {art.title}
                        </h3>
                        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                          {art.excerpt}
                        </p>
                      </div>
                      <span className="hidden h-9 w-9 items-center justify-center rounded-full border border-border text-foreground transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground md:inline-flex">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </Link>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* 04 — Contact */}
        <section id="contact" className="py-16 md:py-24">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <Reveal>
              <div className="relative overflow-hidden rounded-[28px] border border-border bg-card px-6 py-12 sm:px-10 md:px-14 md:py-16">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-primary/15"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-8 -top-8 h-52 w-52 rounded-full border border-primary/15"
                />

                <div className="relative grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
                  <div>
                    <p className="eyebrow">
                      <span className="eyebrow-index">04</span>
                      <span aria-hidden="true">/</span>
                      <span>Collaboration</span>
                    </p>
                    <h2 className="display mt-5 text-[2.2rem] sm:text-[2.8rem] md:text-[3.2rem]">
                      Let&apos;s work{" "}
                      <span className="font-serif-italic text-primary">together.</span>
                    </h2>
                    <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted-foreground">
                      Have a project inquiry, a product idea, or an engineering
                      challenge worth solving? I&apos;m open to freelance work,
                      collaborations, and open-source contributions.
                    </p>

                    <div className="mt-9 space-y-3 text-sm text-ink-soft">
                      <a
                        href="mailto:me@kevinadiwiguna.dev"
                        className="flex items-center gap-3 transition-colors hover:text-foreground"
                      >
                        <Mail className="h-4 w-4 text-primary" />
                        me@kevinadiwiguna.dev
                      </a>
                      <p className="flex items-center gap-3">
                        <MapPin className="h-4 w-4 text-primary" />
                        Mataram, Lombok, Indonesia
                      </p>
                    </div>

                    <div className="mt-9 flex flex-wrap gap-2">
                      {[
                        { label: "GitHub", href: "https://github.com/KevinAdiwiguna" },
                        { label: "LinkedIn", href: "https://www.linkedin.com/in/kevinadiwiguna" },
                        { label: "X", href: "https://x.com/kepinkun112" },
                      ].map((s) => (
                        <a
                          key={s.label}
                          href={s.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-xs text-ink-soft transition-colors hover:border-primary/50 hover:text-foreground"
                        >
                          {s.label}
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[20px] border border-border bg-background p-6 sm:p-7">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      Send a message
                    </p>
                    <form className="mt-5 space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="mb-1.5 block text-xs font-medium text-ink-soft"
                          >
                            Name
                          </label>
                          <input
                            id="contact-name"
                            name="name"
                            required
                            className="h-11 w-full rounded-xl border border-border bg-card px-3.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
                            placeholder="Your name"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="contact-email"
                            className="mb-1.5 block text-xs font-medium text-ink-soft"
                          >
                            Email
                          </label>
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            required
                            className="h-11 w-full rounded-xl border border-border bg-card px-3.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
                            placeholder="you@example.com"
                          />
                        </div>
                      </div>
                      <div>
                        <label
                          htmlFor="contact-message"
                          className="mb-1.5 block text-xs font-medium text-ink-soft"
                        >
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          required
                          rows={5}
                          className="w-full resize-none rounded-xl border border-border bg-card px-3.5 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
                          placeholder="Tell me about your project or inquiry…"
                        />
                      </div>
                      <button
                        type="submit"
                        className="inline-flex h-11 w-full items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                      >
                        Send message
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
