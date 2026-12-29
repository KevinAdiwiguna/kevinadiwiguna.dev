"use client";

import {
  ArrowUpRight,
  FileText,
  FolderKanban,
  History,
  Inbox,
  LayoutDashboard,
  Settings2,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const items = [
  { href: "/dashboard", label: "overview", icon: LayoutDashboard, exact: true },
  { href: "/dashboard/projects", label: "projects", icon: FolderKanban },
  { href: "/dashboard/blogs", label: "blogs", icon: FileText },
  { href: "/dashboard/experience", label: "experience", icon: History },
  { href: "/dashboard/messages", label: "inbox", icon: Inbox },
];

export function DashboardNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Dashboard"
      className="flex gap-1 overflow-x-auto lg:flex-col lg:gap-0.5 lg:overflow-visible"
    >
      {items.map((item) => {
        const active = item.exact
          ? pathname === item.href
          : pathname.startsWith(item.href);
        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "group flex shrink-0 items-center gap-3 rounded-sm px-3 py-2.5 font-mono text-[0.62rem] tracking-[0.1em] uppercase transition-colors",
              active
                ? "bg-accent text-accent-foreground"
                : "text-muted hover:bg-surface hover:text-foreground",
            )}
          >
            <Icon className="size-3.5" />
            {item.label}
            {active ? (
              <span className="ml-auto hidden size-1 bg-accent-foreground/50 lg:block" />
            ) : null}
          </Link>
        );
      })}
      <div className="my-2 hidden h-px bg-line lg:block" />
      <Link
        href="/"
        className="hidden items-center gap-3 rounded-sm px-3 py-2.5 font-mono text-[0.62rem] tracking-[0.1em] text-muted uppercase transition-colors hover:bg-surface hover:text-foreground lg:flex"
      >
        <Settings2 className="size-3.5" />
        view site
        <ArrowUpRight className="ml-auto size-3" />
      </Link>
    </nav>
  );
}
