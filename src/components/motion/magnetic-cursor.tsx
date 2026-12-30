"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/components/motion/gsap";

type Preview = {
  title: string;
  meta: string;
  hue: number;
  src: string | null;
};

type CursorState = {
  active: boolean;
  label: string;
  preview: Preview | null;
};

const initialState: CursorState = { active: false, label: "", preview: null };

export function MagneticCursor() {
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState<CursorState>(initialState);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!fine || reduced) return;

    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const preview = previewRef.current;
    if (!dot || !ring || !preview) return;

    document.documentElement.dataset.cursorActive = "true";
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });

    // GSAP quickTo tweens run on the shared ticker — no extra rAF loop,
    // and nothing is updated while the pointer is idle.
    const dotX = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power2.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power2.out" });
    const ringX = gsap.quickTo(ring, "x", {
      duration: 0.32,
      ease: "power3.out",
    });
    const ringY = gsap.quickTo(ring, "y", {
      duration: 0.32,
      ease: "power3.out",
    });
    const prevX = gsap.quickTo(preview, "x", {
      duration: 0.45,
      ease: "power3.out",
    });
    const prevY = gsap.quickTo(preview, "y", {
      duration: 0.45,
      ease: "power3.out",
    });

    let visible = false;

    const onMove = (event: PointerEvent) => {
      const { clientX, clientY } = event;
      dotX(clientX);
      dotY(clientY);
      ringX(clientX);
      ringY(clientY);
      prevX(clientX + 28);
      prevY(clientY + 24);
      if (!visible) {
        visible = true;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
    };

    const onLeave = () => {
      visible = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
      setState(initialState);
    };

    const onOver = (event: PointerEvent) => {
      const target = event.target as Element | null;
      if (!target) return;

      const previewEl = target.closest<HTMLElement>("[data-preview-title]");
      const interactive = target.closest<HTMLElement>(
        "a, button, [role='button'], input, textarea, select, [data-cursor]",
      );
      const label =
        target.closest<HTMLElement>("[data-cursor-label]")?.dataset
          .cursorLabel ?? "";

      const previewData = previewEl
        ? {
            title: previewEl.dataset.previewTitle ?? "",
            meta: previewEl.dataset.previewMeta ?? "",
            hue: Number(previewEl.dataset.previewHue ?? "140"),
            src: previewEl.dataset.previewSrc ?? null,
          }
        : null;

      const current = stateRef.current;
      if (
        current.active === Boolean(interactive) &&
        current.label === label &&
        current.preview?.title === previewData?.title
      ) {
        return;
      }
      setState({
        active: Boolean(interactive),
        label,
        preview: previewData,
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf([dot, ring, preview]);
      delete document.documentElement.dataset.cursorActive;
    };
  }, [enabled]);

  if (!enabled) return null;

  const stateVisible = Boolean(state.preview);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[95] hidden md:block"
    >
      <div
        ref={dotRef}
        className="fixed top-0 left-0 size-1.5 rounded-full bg-accent opacity-0 transition-opacity duration-300"
      />
      <div
        ref={ringRef}
        data-active={state.active}
        data-label={state.label ? "true" : "false"}
        className="fixed top-0 left-0 flex size-9 items-center justify-center rounded-full border border-accent/70 bg-accent/5 opacity-0 transition-[width,height,background-color,opacity] duration-300 ease-out data-[active=true]:size-20 data-[active=true]:bg-accent data-[active=true]:text-accent-foreground data-[label=true]:size-24"
      >
        {state.label ? (
          <span className="px-2 text-center font-mono text-[0.55rem] leading-tight font-semibold tracking-[0.16em] uppercase">
            {state.label}
          </span>
        ) : null}
      </div>

      <div
        ref={previewRef}
        data-visible={stateVisible ? "true" : "false"}
        className="fixed top-0 left-0 w-72 origin-top-left scale-90 opacity-0 transition-[opacity,scale] duration-300 ease-out data-[visible=true]:scale-100 data-[visible=true]:opacity-100"
      >
        {state.preview ? <PreviewCard preview={state.preview} /> : null}
      </div>
    </div>
  );
}

function PreviewCard({ preview }: { preview: Preview }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line-strong bg-surface shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
      <div
        className="relative flex h-40 items-end overflow-hidden p-4"
        style={{
          background: `radial-gradient(120% 120% at 15% 10%, hsl(${preview.hue} 80% 62% / 0.85), hsl(${preview.hue + 40} 60% 12%) 55%, #080808)`,
        }}
      >
        {preview.src ? (
          // biome-ignore lint/performance/noImgElement: previews use dynamic CMS URLs
          <img
            src={preview.src}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover"
          />
        ) : (
          <span className="font-serif-italic text-6xl leading-none text-black/25">
            {preview.title.slice(0, 2).toUpperCase()}
          </span>
        )}
        <div className="relative z-10 flex w-full items-center justify-between font-mono text-[0.6rem] tracking-[0.14em] text-white/80 uppercase">
          <span>Case study</span>
          <span>View project →</span>
        </div>
      </div>
      <div className="space-y-1 border-t border-line p-4">
        <p className="text-sm font-medium">{preview.title}</p>
        <p className="font-mono text-[0.62rem] tracking-[0.12em] text-muted uppercase">
          {preview.meta}
        </p>
      </div>
    </div>
  );
}
