import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";

const sections = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/writing", label: "Writing" },
  { href: "/about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

const elsewhere = [
  { href: "https://github.com/KevinAdiwiguna", label: "GitHub" },
  { href: "https://www.linkedin.com/in/kevinadiwiguna", label: "LinkedIn" },
  { href: "https://x.com/kepinkun112", label: "X / Twitter" },
  { href: "mailto:me@kevinadiwiguna.dev", label: "Email" },
];

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-foreground text-[11px] font-medium text-background">
                KA
              </span>
              <span className="text-[15px] font-medium tracking-tight">
                Kevin Adiwiguna
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Full-stack developer building high-performance, futuristic web
              applications with clean architecture.
            </p>
            <a
              href="mailto:me@kevinadiwiguna.dev"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
            >
              <Mail className="h-4 w-4 text-primary" />
              me@kevinadiwiguna.dev
            </a>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Sections
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {sections.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink-soft transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Elsewhere
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {elsewhere.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                    className="inline-flex items-center gap-1 text-ink-soft transition-colors hover:text-foreground"
                  >
                    {item.label}
                    <ArrowUpRight className="h-3 w-3 text-muted-foreground" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Based in
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Mataram, Lombok
              <br />
              West Nusa Tenggara, Indonesia
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-xs text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Available for remote work
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Ida Bagus Kevin Adiwiguna. All rights reserved.</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em]">
            Designed &amp; built with Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}
