"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LocalClock } from "@/components/layout/local-clock";
import { CommandPaletteTrigger } from "@/components/motion/command-palette";
import {
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
  useGSAP,
} from "@/components/motion/gsap";
import { navItems, siteConfig } from "@/lib/content";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const header = headerRef.current;
      if (!header) return;

      if (menuOpen || prefersReducedMotion()) {
        gsap.set(header, { yPercent: 0 });
        return;
      }

      const show = gsap.to(header, {
        yPercent: 0,
        duration: 0.45,
        ease: "power3.out",
        paused: true,
      });
      const hide = gsap.to(header, {
        yPercent: -100,
        duration: 0.4,
        ease: "power3.in",
        paused: true,
      });

      const trigger = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const y = self.scroll();
          if (y < 140) {
            hide.pause();
            show.play();
            return;
          }
          if (self.direction === 1) {
            show.pause();
            hide.play();
          } else {
            hide.pause();
            show.play();
          }
        },
      });

      return () => {
        trigger.kill();
        show.kill();
        hide.kill();
      };
    },
    { dependencies: [menuOpen] },
  );

  useGSAP(
    () => {
      if (!menuOpen || prefersReducedMotion()) return;
      const menu = menuRef.current;
      if (!menu) return;

      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.fromTo(
        menu,
        { clipPath: "inset(0 0 100% 0)" },
        { clipPath: "inset(0 0 0% 0)", duration: 0.65 },
      )
        .fromTo(
          ".mobile-menu-link",
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.055 },
          "-=0.42",
        )
        .fromTo(
          ".mobile-menu-brand",
          { opacity: 0, y: -10 },
          { opacity: 1, y: 0, duration: 0.45 },
          "-=0.55",
        )
        .fromTo(
          ".mobile-menu-foot",
          { opacity: 0 },
          { opacity: 1, duration: 0.35 },
          "-=0.25",
        );
    },
    { scope: menuRef, dependencies: [menuOpen] },
  );

  const closeMenu = () => {
    const menu = menuRef.current;
    if (!menu || prefersReducedMotion()) {
      setMenuOpen(false);
      return;
    }
    gsap.to(menu, {
      clipPath: "inset(0 0 100% 0)",
      opacity: 0,
      duration: 0.35,
      ease: "power3.in",
      onComplete: () => setMenuOpen(false),
    });
  };

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        const menu = menuRef.current;
        if (!menu || prefersReducedMotion()) {
          setMenuOpen(false);
          return;
        }
        gsap.to(menu, {
          clipPath: "inset(0 0 100% 0)",
          opacity: 0,
          duration: 0.35,
          ease: "power3.in",
          onComplete: () => setMenuOpen(false),
        });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <header
        ref={headerRef}
        className="fixed inset-x-0 top-0 z-40 border-b border-line bg-background/70 backdrop-blur-xl"
      >
        <div className="container-site flex h-16 items-center justify-between gap-6">
          <Link
            href="/"
            className="group flex items-center gap-3"
            aria-label="Kevin Adiwiguna — home"
          >
            <span className="flex size-7 items-center justify-center border border-accent/50 font-mono text-[0.6rem] text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
              KA
            </span>
            <span className="hidden font-mono text-[0.65rem] tracking-[0.14em] text-foreground/80 uppercase sm:inline">
              kevin@dev
              <span className="text-muted">:~$</span>
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 lg:flex"
          >
            {navItems.slice(0, 7).map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href.replace("/#", "/"));

              return (
                <Link
                  key={item.index}
                  href={item.href}
                  className={cn(
                    "group relative flex items-baseline gap-1.5 font-mono text-[0.6rem] tracking-[0.12em] uppercase transition-colors",
                    isActive
                      ? "text-accent"
                      : "text-muted hover:text-foreground",
                  )}
                >
                  <span className="text-[0.52rem] opacity-60">
                    {item.index}.
                  </span>
                  {item.label}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-x-0 -bottom-1 h-px origin-left bg-accent transition-transform duration-300 ease-out",
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100",
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 font-mono text-[0.58rem] tracking-[0.12em] text-muted uppercase xl:flex">
              <span className="size-1.5 animate-pulse-dot rounded-full bg-accent" />
              status: online
            </div>
            <CommandPaletteTrigger />
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="flex size-9 items-center justify-center border border-line text-foreground transition-colors hover:border-accent hover:text-accent lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-4" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div
          ref={menuRef}
          className="fixed inset-0 z-50 flex flex-col bg-background lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <div className="mobile-menu-brand flex h-16 items-center justify-between border-b border-line px-5">
            <span className="font-mono text-[0.62rem] tracking-[0.14em] text-muted uppercase">
              navigation
            </span>
            <button
              type="button"
              onClick={closeMenu}
              className="flex size-9 items-center justify-center border border-line hover:border-accent hover:text-accent"
              aria-label="Close menu"
            >
              <X className="size-4" />
            </button>
          </div>
          <nav className="container-site flex flex-1 flex-col justify-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.index}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="group flex items-baseline gap-4 overflow-hidden border-b border-line py-3.5"
              >
                <span className="font-mono text-[0.62rem] text-muted">
                  {item.index}.
                </span>
                <span className="mobile-menu-link font-display text-4xl tracking-tight uppercase transition-colors group-hover:text-accent">
                  {item.label}
                </span>
                <span className="mobile-menu-link ml-auto font-mono text-[0.55rem] tracking-[0.1em] text-muted/60 uppercase">
                  {item.command}
                </span>
              </Link>
            ))}
          </nav>
          <div className="mobile-menu-foot flex items-center justify-between border-t border-line px-5 py-4 font-mono text-[0.58rem] tracking-[0.12em] text-muted uppercase">
            <LocalClock />
            <a
              href={`mailto:${siteConfig.email}`}
              className="hover:text-accent"
            >
              {siteConfig.email}
            </a>
          </div>
        </div>
      ) : null}
    </>
  );
}
