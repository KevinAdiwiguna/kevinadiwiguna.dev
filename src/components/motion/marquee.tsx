"use client";

import { useRef } from "react";
import {
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
  useGSAP,
} from "@/components/motion/gsap";

/**
 * Seamless, GSAP-driven marquee. Renders its children twice (the second copy
 * is aria-hidden) and loops xPercent for an infinite, jank-free scroll.
 */
export function Marquee({
  children,
  speed = 38,
  reverse = false,
  pauseOnHover = true,
  className,
  copyClassName,
}: {
  children: React.ReactNode;
  speed?: number;
  reverse?: boolean;
  pauseOnHover?: boolean;
  className?: string;
  copyClassName?: string;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const track = trackRef.current;
      const wrapper = wrapperRef.current;
      if (!track || !wrapper) return;

      if (prefersReducedMotion()) {
        gsap.set(track, { xPercent: 0 });
        return;
      }

      gsap.set(track, { xPercent: reverse ? -50 : 0 });

      const tween = gsap.to(track, {
        xPercent: reverse ? 0 : -50,
        duration: speed,
        ease: "none",
        repeat: -1,
        force3D: true,
      });

      // Only burn frames while the marquee is actually on screen.
      const visibility = ScrollTrigger.create({
        trigger: wrapper,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          if (self.isActive) {
            tween.play();
          } else {
            tween.pause();
          }
        },
      });
      if (!visibility.isActive) tween.pause();

      let slow: gsap.core.Tween | null = null;
      const setSpeed = (value: number) => {
        slow?.kill();
        slow = gsap.to(tween, {
          timeScale: value,
          duration: 0.6,
          ease: "power2.out",
          overwrite: true,
        });
      };

      const onEnter = () => {
        if (pauseOnHover) setSpeed(0.15);
      };
      const onLeave = () => {
        if (pauseOnHover) setSpeed(1);
      };

      if (pauseOnHover) {
        wrapper.addEventListener("pointerenter", onEnter);
        wrapper.addEventListener("pointerleave", onLeave);
      }

      return () => {
        if (pauseOnHover) {
          wrapper.removeEventListener("pointerenter", onEnter);
          wrapper.removeEventListener("pointerleave", onLeave);
        }
        visibility.kill();
        tween.kill();
        slow?.kill();
      };
    },
    { scope: wrapperRef, dependencies: [speed, reverse, pauseOnHover] },
  );

  return (
    <div ref={wrapperRef} className={className}>
      <div ref={trackRef} className="flex w-max items-center">
        <div className={`flex shrink-0 items-center ${copyClassName ?? ""}`}>
          {children}
        </div>
        <div
          aria-hidden
          className={`flex shrink-0 items-center ${copyClassName ?? ""}`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
