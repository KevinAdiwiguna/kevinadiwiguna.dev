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
              <span className="grid size-8 place-items-center rounded-full bg-foreground text-[11px] font-medium text-background">
                KA
              </span>
              <div>
                <p className="text-sm font-medium tracking-tight">
                  Kevin Adiwiguna
                </p>
                <p className="mt-0.5 font-mono text-[0.55rem] tracking-[0.14em] text-muted uppercase">
                  Admin studio
                </p>
              </div>
            </Link>
          </div>
          <div className="p-3">
            <p className="px-3 pb-2 font-mono text-[0.55rem] tracking-[0.16em] text-muted/70 uppercase">
              Workspace
            </p>
            <DashboardNav />
          </div>
        </div>
        <div className="space-y-3 border-t border-line p-4">
          <div className="flex items-center gap-2 text-xs text-muted">
            <span className="size-1.5 rounded-full bg-accent" />
            Connected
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
                className="grid size-8 place-items-center rounded-full bg-foreground text-[11px] font-medium text-background lg:hidden"
              >
                KA
              </Link>
              <div>
                <p className="text-sm font-medium tracking-tight">Dashboard</p>
                <p className="mt-0.5 text-xs text-muted">{session.user.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden font-mono text-[0.55rem] tracking-[0.1em] text-muted uppercase md:inline">
                <LocalClock />
              </span>
              <Link
                href="/"
                className="hidden items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground sm:flex"
              >
                View site
                <ArrowUpRight className="size-3.5" />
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
