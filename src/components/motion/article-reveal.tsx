"use client";

import { useRef } from "react";
import {
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
  useGSAP,
} from "@/components/motion/gsap";

/**
 * Batched scroll-reveal for long-form content (Tiptap output).
 * Elements animate in as they cross the viewport, regardless of how long
 * the document is. No-JS / reduced-motion users see the content directly.
 */
export function ArticleReveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const root = ref.current;
      if (!root) return;

      const items = Array.from(
        root.querySelectorAll<HTMLElement>(".max-w-none > div > *"),
      );
      if (items.length === 0) return;

      gsap.set(items, { opacity: 0, y: 24 });

      const batch = ScrollTrigger.batch(items, {
        start: "top 88%",
        once: true,
        onEnter: (elements) => {
          gsap.to(elements, {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.07,
            ease: "expo.out",
            overwrite: true,
          });
        },
      });

      return () => {
        for (const trigger of batch) trigger.kill();
      };
    },
    { scope: ref },
  );

  return <div ref={ref}>{children}</div>;
}
