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
 * Pure CSS/typography — no fake screenshots, no external images.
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
      ? "bg-night text-paper border-white/10"
      : tone === "blue"
        ? "bg-[#e9edf8] text-foreground border-[#d5dcf2]"
        : "bg-card text-foreground border-border";

  const muted = tone === "dark" ? "text-white/50" : "text-muted-foreground";
  const line = tone === "dark" ? "border-white/10" : "border-border";
  const accentText = tone === "dark" ? "text-[#9fb4ff]" : "text-primary";

  return (
    <div
      className={`relative flex aspect-[16/10] flex-col justify-between overflow-hidden rounded-[22px] border p-6 sm:p-8 ${surface} ${className}`}
    >
      {/* subtle hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage:
            tone === "dark"
              ? "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)"
              : "linear-gradient(to right, rgba(32,33,36,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(32,33,36,0.04) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border ${
          tone === "dark" ? "border-white/10" : "border-primary/15"
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-6 -top-10 h-36 w-36 rounded-full border ${
          tone === "dark" ? "border-white/10" : "border-primary/15"
        }`}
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
          <span className={`h-1.5 w-1.5 rounded-full ${tone === "dark" ? "bg-[#9fb4ff]" : "bg-primary"}`} />
          Case study
        </span>
        <span className={`font-mono text-[10px] uppercase tracking-[0.16em] ${muted}`}>
          kevinadiwiguna.dev
        </span>
      </div>
    </div>
  );
}
