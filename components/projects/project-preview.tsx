type ProjectPreviewProps = {
  index: string;
  title: string;
  category: string;
  year?: string;
  tone?: "light" | "dark" | "blue";
  className?: string;
};

/**
 * Editorial preview panel used when a project has no screenshot yet.
 * Pure CSS/typography — no empty image frames, no fake screenshots.
 */
export function ProjectPreview({
  index,
  title,
  category,
  year = "2026",
  tone = "light",
  className = "",
}: ProjectPreviewProps) {
  const surface =
    tone === "dark"
      ? "bg-[#08090c] text-foreground border-border"
      : tone === "blue"
        ? "bg-[#111a34] text-foreground border-[#22305c]"
        : "bg-card text-foreground border-border";

  const line = tone === "blue" ? "border-[#22305c]" : "border-border";
  const accentText = tone === "blue" ? "text-[#a9bcff]" : "text-primary";
  const muted = "text-muted-foreground";

  return (
    <div
      className={`relative flex aspect-[16/10] flex-col justify-between overflow-hidden rounded-[22px] border p-6 sm:p-8 ${surface} ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border border-primary/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -top-10 h-36 w-36 rounded-full border border-primary/20"
      />

      <div className="relative flex items-center justify-between">
        <span className={`font-mono text-[10px] uppercase tracking-[0.16em] ${muted}`}>
          {category}
        </span>
        <span className={`font-mono text-[10px] uppercase tracking-[0.16em] ${muted}`}>
          {year}
        </span>
      </div>

      <div className="relative">
        <p className={`font-serif-italic text-[64px] leading-none sm:text-[84px] ${accentText}`}>
          {index}
        </p>
        <h3 className="mt-2 max-w-[18ch] text-xl font-medium leading-snug tracking-tight sm:text-2xl">
          {title}
        </h3>
      </div>

      <div className={`relative flex items-center justify-between border-t pt-4 ${line}`}>
        <span className={`flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] ${muted}`}>
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          Case study
        </span>
        <span className={`font-mono text-[10px] uppercase tracking-[0.16em] ${muted}`}>
          kevinadiwiguna.dev
        </span>
      </div>
    </div>
  );
}
