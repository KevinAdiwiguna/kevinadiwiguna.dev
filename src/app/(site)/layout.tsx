import { Suspense } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CommandPaletteProvider } from "@/components/motion/command-palette";
import { MagneticCursor } from "@/components/motion/magnetic-cursor";
import { MotionProvider } from "@/components/motion/motion-provider";
import { RouteScrollReset } from "@/components/motion/route-scroll-reset";
import { ScrollProgress } from "@/components/motion/scroll-progress";

export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <MotionProvider>
      <CommandPaletteProvider>
        <div className="relative">
          <div
            aria-hidden
            className="grid-lines pointer-events-none fixed inset-0 z-0 opacity-[0.22] [mask-image:radial-gradient(ellipse_at_50%_0%,black_10%,transparent_75%)]"
          />
          <div
            aria-hidden
            className="noise-overlay pointer-events-none fixed inset-0 z-0 opacity-[0.03]"
          />
          <MagneticCursor />
          <ScrollProgress />
          <Suspense fallback={null}>
            <RouteScrollReset />
          </Suspense>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-sm focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-accent-foreground"
          >
            Skip to content
          </a>
          <Suspense
            fallback={
              <div className="fixed inset-x-0 top-0 z-40 h-16 border-b border-line bg-background/70 backdrop-blur-xl" />
            }
          >
            <SiteHeader />
          </Suspense>
          <main id="main" className="relative z-10 flex-1 pt-16">
            {children}
          </main>
          <SiteFooter />
        </div>
      </CommandPaletteProvider>
    </MotionProvider>
  );
}
