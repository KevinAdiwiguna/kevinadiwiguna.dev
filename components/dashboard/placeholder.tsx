import type { ReactNode } from "react";

export function AdminPlaceholder({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div>
      <p className="eyebrow">
        <span className="eyebrow-index">{eyebrow}</span>
      </p>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <h1 className="display text-3xl md:text-4xl">{title}</h1>
        {action}
      </div>
      <div className="mt-8 rounded-[22px] border border-dashed border-border bg-card/60 px-6 py-16 text-center">
        <p className="font-serif-italic text-2xl text-muted-foreground">
          {description}
        </p>
      </div>
    </div>
  );
}
