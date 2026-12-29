"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/components/motion/gsap";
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
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const root = ref.current;
      if (!root) return;

      const tl = gsap.timeline({
        defaults: { ease: "expo.out" },
        scrollTrigger: { trigger: root, start: "top 86%", once: true },
      });

      tl.from(".sh-eyebrow", { opacity: 0, y: 12, duration: 0.55 })
        .from(
          ".sh-line",
          { scaleX: 0, transformOrigin: "left center", duration: 0.7 },
          0,
        )
        .fromTo(
          ".sh-title",
          { yPercent: 22, opacity: 0, clipPath: "inset(0 0 100% 0)" },
          {
            yPercent: 0,
            opacity: 1,
            clipPath: "inset(0 0 -14% 0)",
            duration: 0.95,
          },
          0.08,
        )
        .from(".sh-desc", { opacity: 0, y: 16, duration: 0.6 }, 0.32);
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      className={cn(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <div className="sh-eyebrow flex items-center gap-3">
        <span className="font-mono text-[0.62rem] tracking-[0.16em] text-accent">
          {index}.
        </span>
        <span className="sh-line h-px w-8 bg-line-strong" aria-hidden />
        <span className="font-mono text-[0.62rem] tracking-[0.14em] text-muted uppercase">
          {command}
        </span>
      </div>
      <h2 className="sh-title display-xl text-[clamp(2.8rem,6.5vw,6rem)] text-balance">
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "sh-desc max-w-2xl text-sm leading-relaxed text-muted md:text-base",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
