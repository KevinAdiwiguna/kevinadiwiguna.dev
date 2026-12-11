import { ArrowLeft } from "lucide-react";
import Link from "next/link";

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
  return (
    <header className="relative overflow-hidden border-b border-line pt-14 pb-14 md:pt-20 md:pb-20">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-0 font-display text-[22vw] leading-none text-foreground/[0.025] uppercase select-none"
      >
        {label}
      </div>
      <div className="container-site relative">
        <Link
          href="/"
          className="group mb-10 inline-flex items-center gap-2 font-mono text-[0.58rem] tracking-[0.14em] text-muted uppercase transition-colors hover:text-accent"
        >
          <ArrowLeft className="size-3 transition-transform group-hover:-translate-x-0.5" />
          back to home
        </Link>

        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3 font-mono text-[0.6rem] tracking-[0.14em] text-muted uppercase">
              <span className="text-accent">{index}.</span>
              <span className="h-px w-8 bg-line-strong" />
              <span>{label}</span>
            </div>
            <h1 className="display-xl text-[clamp(3rem,8.5vw,8rem)] text-balance">
              {title}
            </h1>
          </div>
          <div className="space-y-5">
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
