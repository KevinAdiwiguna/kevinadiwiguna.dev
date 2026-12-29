"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "./gsap";
import { scrollToTarget, setLenis } from "./lenis-store";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  // Content streams in via Suspense (projects, writing, timeline). Whenever
  // the document height settles or fonts finish loading, refresh ScrollTrigger
  // so pinned/scrubbed sections don't keep stale offsets.
  useEffect(() => {
    let timeout: number | undefined;

    const refresh = () => {
      window.clearTimeout(timeout);
      timeout = window.setTimeout(() => ScrollTrigger.refresh(), 140);
    };

    const observer = new ResizeObserver(refresh);
    observer.observe(document.body);
    window.addEventListener("load", refresh);
    if (document.fonts) {
      void document.fonts.ready.then(refresh).catch(() => undefined);
    }

    return () => {
      observer.disconnect();
      window.removeEventListener("load", refresh);
      window.clearTimeout(timeout);
    };
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 1,
      touchMultiplier: 1.2,
      smoothWheel: true,
    });

    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    if (window.location.hash) {
      window.setTimeout(() => scrollToTarget(window.location.hash), 80);
    }

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey) return;
      const anchor = (event.target as Element | null)?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      let url: URL;
      try {
        url = new URL(href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (url.pathname !== window.location.pathname) return;
      if (!url.hash || url.hash.length < 2) return;

      event.preventDefault();
      scrollToTarget(url.hash);
      window.history.replaceState(null, "", url.hash);
    };

    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return <>{children}</>;
}
