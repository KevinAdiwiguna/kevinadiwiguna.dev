"use client";

import { useEffect, useRef, useState } from "react";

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

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!fine || reduced) return;

    setEnabled(true);
    document.documentElement.dataset.cursorActive = "true";

    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: pointer.x, y: pointer.y };
    const preview = { x: pointer.x, y: pointer.y };
    let frame = 0;
    let visible = false;

    const onMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      if (!visible) {
        visible = true;
        if (ringRef.current) ringRef.current.style.opacity = "1";
        if (dotRef.current) dotRef.current.style.opacity = "1";
      }
    };

    const onLeave = () => {
      visible = false;
      if (ringRef.current) ringRef.current.style.opacity = "0";
      if (dotRef.current) dotRef.current.style.opacity = "0";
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

      setState((current) => {
        if (
          current.active === Boolean(interactive) &&
          current.label === label &&
          current.preview?.title === previewData?.title
        ) {
          return current;
        }
        return { active: Boolean(interactive), label, preview: previewData };
      });
    };

    const tick = () => {
      ring.x += (pointer.x - ring.x) * 0.16;
      ring.y += (pointer.y - ring.y) * 0.16;
      preview.x += (pointer.x - preview.x) * 0.1;
      preview.y += (pointer.y - preview.y) * 0.1;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      }
      if (previewRef.current) {
        previewRef.current.style.transform = `translate3d(${preview.x + 28}px, ${preview.y + 24}px, 0)`;
      }

      frame = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    frame = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerleave", onLeave);
      delete document.documentElement.dataset.cursorActive;
      setEnabled(false);
    };
  }, []);

  if (!enabled) return null;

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
        className="fixed top-0 left-0 flex size-9 items-center justify-center rounded-full border border-accent/70 bg-accent/5 opacity-0 backdrop-blur-[1px] transition-[width,height,background-color,opacity] duration-300 ease-out data-[active=true]:size-20 data-[active=true]:bg-accent data-[active=true]:text-accent-foreground data-[label=true]:size-24"
      >
        {state.label ? (
          <span className="px-2 text-center font-mono text-[0.55rem] leading-tight font-semibold tracking-[0.16em] uppercase">
            {state.label}
          </span>
        ) : null}
      </div>

      <div
        ref={previewRef}
        data-visible={state.preview ? "true" : "false"}
        className="fixed top-0 left-0 w-72 origin-top-left scale-90 opacity-0 transition-[opacity,scale] duration-300 ease-out data-[visible=true]:scale-100 data-[visible=true]:opacity-100"
      >
        {state.preview ? <PreviewCard preview={state.preview} /> : null}
      </div>
    </div>
  );
}

function PreviewCard({ preview }: { preview: Preview }) {
  return (
    <div className="overflow-hidden rounded-sm border border-line-strong bg-surface shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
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
            className="absolute inset-0 size-full object-cover"
          />
        ) : (
          <span className="font-display text-6xl leading-none text-black/25">
            {preview.title.slice(0, 2).toUpperCase()}
          </span>
        )}
        <div className="relative z-10 flex w-full items-center justify-between font-mono text-[0.6rem] tracking-[0.16em] text-white/80 uppercase">
          <span>ls ./projects</span>
          <span>open_case →</span>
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
