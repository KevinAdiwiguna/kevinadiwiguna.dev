import { cn } from "@/lib/utils";

export function FormField({
  label,
  htmlFor,
  hint,
  error,
  className,
  children,
}: {
  label: string;
  htmlFor?: string;
  hint?: string;
  error?: string[];
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <label
          htmlFor={htmlFor}
          className="font-mono text-[0.6rem] tracking-[0.14em] text-muted uppercase"
        >
          {label}
        </label>
        {hint ? (
          <span className="font-mono text-[0.5rem] tracking-[0.08em] text-muted/50 uppercase">
            {hint}
          </span>
        ) : null}
      </div>
      {children}
      {error && error.length > 0 ? (
        <p className="font-mono text-[0.58rem] text-danger">{error[0]}</p>
      ) : null}
    </div>
  );
}

export function FormSection({
  title,
  command,
  children,
  className,
}: {
  title: string;
  command?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn("rounded-sm border border-line bg-surface/30", className)}
    >
      <div className="flex items-center justify-between border-b border-line bg-surface/60 px-4 py-2.5">
        <h2 className="font-mono text-[0.58rem] tracking-[0.14em] text-foreground uppercase">
          {title}
        </h2>
        {command ? (
          <span className="font-mono text-[0.5rem] tracking-[0.08em] text-muted uppercase">
            {command}
          </span>
        ) : null}
      </div>
      <div className="space-y-5 p-4 md:p-5">{children}</div>
    </section>
  );
}

export function SubmitBar({
  pending,
  error,
  cancelHref,
  submitLabel = "save",
}: {
  pending: boolean;
  error?: string | null;
  cancelHref: string;
  submitLabel?: string;
}) {
  return (
    <div className="sticky bottom-4 z-20 flex flex-wrap items-center justify-between gap-4 rounded-sm border border-line-strong bg-background/90 p-3 backdrop-blur-xl">
      <div className="min-w-0">
        {error ? (
          <p className="truncate font-mono text-[0.6rem] text-danger">
            {error}
          </p>
        ) : (
          <p className="font-mono text-[0.55rem] tracking-[0.08em] text-muted uppercase">
            all mutations validated with zod · authenticated server actions
          </p>
        )}
      </div>
      <div className="flex items-center gap-2">
        <a
          href={cancelHref}
          className="inline-flex h-9 items-center border border-line px-4 font-mono text-[0.55rem] tracking-[0.12em] text-muted uppercase transition-colors hover:border-line-strong hover:text-foreground"
        >
          cancel
        </a>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-9 items-center bg-accent px-5 font-mono text-[0.55rem] tracking-[0.14em] text-accent-foreground uppercase transition-colors hover:bg-foreground disabled:cursor-wait disabled:opacity-60"
        >
          {pending ? "saving…" : submitLabel}
        </button>
      </div>
    </div>
  );
}
