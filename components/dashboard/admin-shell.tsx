"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  BookOpen,
  FolderKanban,
  Image as ImageIcon,
  LayoutDashboard,
  Settings,
  Tags,
} from "lucide-react";

const nav = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban },
  { href: "/admin/blog", label: "Blog", icon: BookOpen },
  { href: "/admin/media", label: "Media", icon: ImageIcon },
  { href: "/admin/categories", label: "Categories", icon: Tags },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex max-w-[1440px] flex-col lg:flex-row">
        <aside className="border-b border-border bg-card/60 lg:sticky lg:top-0 lg:h-screen lg:w-[248px] lg:shrink-0 lg:border-b-0 lg:border-r">
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-5 py-5 lg:px-6 lg:py-6">
              <Link href="/admin" className="flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-foreground text-[11px] font-medium text-background">
                  KA
                </span>
                <span className="flex flex-col leading-none">
                  <span className="text-sm font-medium tracking-tight">Kevin Adiwiguna</span>
                  <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
                    Admin studio
                  </span>
                </span>
              </Link>
            </div>

            <nav
              aria-label="Admin"
              className="flex gap-1.5 overflow-x-auto px-4 pb-4 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-4 lg:pb-6"
            >
              {nav.map((item) => {
                const active = item.exact
                  ? pathname === item.href
                  : pathname.startsWith(item.href);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`inline-flex shrink-0 items-center gap-2.5 rounded-full px-3.5 py-2 text-sm transition-colors lg:rounded-xl lg:px-3 lg:py-2.5 ${
                      active
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-auto hidden border-t border-border p-4 lg:block">
              <Link
                href="/"
                className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                View public site
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1 px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
          <div className="mx-auto w-full max-w-5xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
