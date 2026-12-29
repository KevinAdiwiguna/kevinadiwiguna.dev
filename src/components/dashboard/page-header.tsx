import { Plus } from "lucide-react";
import Link from "next/link";

export function DashboardPageHeader({
  index,
  title,
  description,
  action,
}: {
  index: string;
  title: string;
  description: string;
  action?: { href: string; label: string };
}) {
  return (
    <header className="mb-8 flex flex-col gap-4 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="font-mono text-[0.55rem] tracking-[0.14em] text-muted uppercase">
          <span className="text-accent">{index}</span> / admin
        </p>
        <h1 className="mt-2 text-2xl font-medium tracking-tight md:text-3xl">
          {title}
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-muted">{description}</p>
      </div>
      {action ? (
        <Link
          href={action.href}
          className="inline-flex h-10 shrink-0 items-center gap-2 bg-accent px-4 font-mono text-[0.58rem] tracking-[0.14em] text-accent-foreground uppercase transition-colors hover:bg-foreground"
        >
          <Plus className="size-3.5" />
          {action.label}
        </Link>
      ) : null}
    </header>
  );
}
