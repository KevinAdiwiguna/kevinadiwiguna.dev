import { cn } from "@/lib/utils";

export function SectionHeading({
  index,
  command,
  title,
  description,
  className,
  align = "left",
}: {
  index: string;
  command: string;
  title: React.ReactNode;
  description?: string;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <span className="font-mono text-[0.62rem] tracking-[0.16em] text-accent">
          {index}.
        </span>
        <span className="h-px w-8 bg-line-strong" aria-hidden />
        <span className="font-mono text-[0.62rem] tracking-[0.14em] text-muted uppercase">
          {command}
        </span>
      </div>
      <h2 className="display-xl text-[clamp(2.8rem,6.5vw,6rem)] text-balance">
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "max-w-2xl text-sm leading-relaxed text-muted md:text-base",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
