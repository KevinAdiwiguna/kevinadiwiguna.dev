"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { ScrollTrigger } from "@/components/motion/gsap";
import { getLenis, scrollToTarget } from "@/components/motion/lenis-store";

/**
 * Isolated so `usePathname` sits inside a Suspense boundary. Keeping this out
 * of MotionProvider lets the static shell prerender with Cache Components.
 */
export function RouteScrollReset() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) return;
    if (window.location.hash) {
      const timeout = window.setTimeout(() => {
        scrollToTarget(window.location.hash);
        ScrollTrigger.refresh();
      }, 120);
      return () => window.clearTimeout(timeout);
    }

    getLenis()?.scrollTo(0, { immediate: true });
    window.scrollTo({ top: 0, behavior: "instant" });
    ScrollTrigger.refresh();
  }, [pathname]);

  return null;
}
