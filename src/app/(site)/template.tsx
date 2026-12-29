"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/components/motion/gsap";

export default function SiteTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const wipeRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.fromTo(
        ref.current,
        { opacity: 0, y: 28, clipPath: "inset(0 0 5% 0)" },
        {
          opacity: 1,
          y: 0,
          clipPath: "inset(0 0 0% 0)",
          duration: 0.8,
          clearProps: "opacity,transform,clipPath",
        },
      );

      if (wipeRef.current) {
        tl.fromTo(
          wipeRef.current,
          { scaleX: 0, opacity: 1, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.5, ease: "power3.inOut" },
          0,
        )
          .to(
            wipeRef.current,
            {
              transformOrigin: "right center",
              scaleX: 0,
              duration: 0.5,
              ease: "power3.inOut",
            },
            0.5,
          )
          .set(wipeRef.current, { opacity: 0 });
      }
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="flex min-h-dvh flex-col">
      <span
        ref={wipeRef}
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-16 z-[60] h-[2px] origin-left bg-accent opacity-0"
      />
      {children}
    </div>
  );
}
