import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { DashboardNav } from "@/components/dashboard/dashboard-nav";
import { SignOutButton } from "@/components/dashboard/sign-out-button";
import { LocalClock } from "@/components/layout/local-clock";
import { requireSession } from "@/lib/session";

export const metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-dvh bg-background">
      <Suspense fallback={<DashboardSkeleton />}>
        <DashboardChrome>{children}</DashboardChrome>
      </Suspense>
    </div>
  );
}

async function DashboardChrome({ children }: { children: React.ReactNode }) {
  const session = await requireSession();

  return (
    <div className="lg:grid lg:min-h-dvh lg:grid-cols-[248px_1fr]">
      <aside className="hidden border-r border-line bg-surface/30 lg:flex lg:flex-col lg:justify-between">
        <div>
          <div className="border-b border-line px-5 py-5">
            <Link href="/" className="flex items-center gap-3">
              <span className="flex size-8 items-center justify-center border border-accent/50 font-mono text-[0.6rem] text-accent">
                KA
              </span>
              <div>
                <p className="font-mono text-[0.62rem] tracking-[0.1em] uppercase">
                  cms.console
                </p>
                <p className="font-mono text-[0.5rem] tracking-[0.12em] text-muted uppercase">
                  v2.0.0_prod
                </p>
              </div>
            </Link>
          </div>
          <div className="p-3">
            <p className="px-3 pb-2 font-mono text-[0.5rem] tracking-[0.16em] text-muted/60 uppercase">
              navigation
            </p>
            <DashboardNav />
          </div>
        </div>
        <div className="space-y-3 border-t border-line p-4">
          <div className="flex items-center gap-2 font-mono text-[0.5rem] tracking-[0.1em] text-muted uppercase">
            <span className="size-1.5 animate-pulse-dot rounded-full bg-accent" />
            db: connected
          </div>
          <p className="truncate font-mono text-[0.55rem] text-muted">
            {session.user.email}
          </p>
          <SignOutButton />
        </div>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-30 border-b border-line bg-background/85 backdrop-blur-xl">
          <div className="flex h-16 items-center justify-between gap-4 px-4 md:px-6">
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="flex size-8 items-center justify-center border border-accent/50 font-mono text-[0.58rem] text-accent lg:hidden"
              >
                KA
              </Link>
              <div>
                <p className="font-mono text-[0.62rem] tracking-[0.1em] uppercase">
                  admin / dashboard
                </p>
                <p className="font-mono text-[0.5rem] tracking-[0.1em] text-muted uppercase">
                  {session.user.name}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden font-mono text-[0.55rem] tracking-[0.1em] text-muted uppercase md:inline">
                <LocalClock />
              </span>
              <Link
                href="/"
                className="hidden items-center gap-1.5 font-mono text-[0.55rem] tracking-[0.1em] text-muted uppercase transition-colors hover:text-accent sm:flex"
              >
                site
                <ArrowUpRight className="size-3" />
              </Link>
              <div className="lg:hidden">
                <SignOutButton />
              </div>
            </div>
          </div>
          <div className="border-t border-line px-2 py-1.5 lg:hidden">
            <DashboardNav />
          </div>
        </header>

        <main className="px-4 py-8 md:px-6 md:py-10">{children}</main>
      </div>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="container-site py-20">
      <div className="h-8 w-48 animate-pulse rounded bg-surface-2" />
      <div className="mt-8 h-64 animate-pulse rounded-sm border border-line bg-surface/40" />
    </div>
  );
}
