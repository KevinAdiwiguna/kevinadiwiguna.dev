import {
  ArrowUpRight,
  FileText,
  FolderKanban,
  History,
  Inbox,
} from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { formatDate } from "@/lib/content";
import { getDashboardStats, getRecentMessages } from "@/lib/data/admin";

export default function DashboardOverviewPage() {
  return (
    <div>
      <div className="mb-8 border-b border-line pb-6">
        <p className="font-mono text-[0.55rem] tracking-[0.14em] text-muted uppercase">
          <span className="text-accent">08</span> / admin / overview
        </p>
        <h1 className="mt-2 text-2xl font-medium tracking-tight md:text-3xl">
          System overview
        </h1>
        <p className="mt-1.5 text-sm text-muted">
          Content operations for kevinadiwiguna.dev.
        </p>
      </div>

      <Suspense fallback={<OverviewSkeleton />}>
        <OverviewContent />
      </Suspense>
    </div>
  );
}

async function OverviewContent() {
  const [stats, recent] = await Promise.all([
    getDashboardStats(),
    getRecentMessages(),
  ]);

  const cards = [
    {
      label: "projects",
      value: stats.projects,
      sub: `${stats.publishedProjects} published`,
      href: "/dashboard/projects",
      icon: FolderKanban,
    },
    {
      label: "articles",
      value: stats.blogs,
      sub: `${stats.publishedBlogs} published`,
      href: "/dashboard/blogs",
      icon: FileText,
    },
    {
      label: "messages",
      value: stats.messages,
      sub: `${stats.unread} unread`,
      href: "/dashboard/messages",
      icon: Inbox,
    },
    {
      label: "experience",
      value: "→",
      sub: "timeline entries",
      href: "/dashboard/experience",
      icon: History,
    },
  ];

  return (
    <>
      <div className="grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="group bg-surface/60 p-5 transition-colors hover:bg-surface"
            >
              <div className="flex items-center justify-between font-mono text-[0.55rem] tracking-[0.12em] text-muted uppercase">
                <span>{card.label}</span>
                <Icon className="size-3.5 text-accent" />
              </div>
              <p className="mt-5 font-display text-5xl leading-none">
                {card.value}
              </p>
              <div className="mt-4 flex items-center justify-between font-mono text-[0.52rem] tracking-[0.1em] text-muted uppercase">
                <span>{card.sub}</span>
                <ArrowUpRight className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="rounded-sm border border-line bg-surface/40">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <p className="font-mono text-[0.55rem] tracking-[0.12em] text-muted uppercase">
              inbox.latest
            </p>
            <Link
              href="/dashboard/messages"
              className="font-mono text-[0.52rem] tracking-[0.1em] text-accent uppercase hover:underline"
            >
              open all
            </Link>
          </div>
          {recent.length === 0 ? (
            <p className="px-4 py-10 text-center font-mono text-xs text-muted">
              no messages yet.
            </p>
          ) : (
            <ul className="divide-y divide-line">
              {recent.map((message) => (
                <li key={message.id} className="px-4 py-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="truncate text-sm">
                      {message.name}
                      {!message.read ? (
                        <span className="ml-2 inline-block size-1.5 rounded-full bg-accent align-middle" />
                      ) : null}
                    </p>
                    <span className="shrink-0 font-mono text-[0.5rem] tracking-[0.08em] text-muted uppercase">
                      {formatDate(message.createdAt)}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-1 text-xs text-muted">
                    {message.message}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="space-y-3">
          <p className="font-mono text-[0.55rem] tracking-[0.12em] text-muted uppercase">
            quick.actions
          </p>
          {[
            { href: "/dashboard/projects/new", label: "new project" },
            { href: "/dashboard/blogs/new", label: "new article" },
            { href: "/dashboard/experience/new", label: "new experience" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center justify-between rounded-sm border border-line bg-surface/40 px-4 py-3 font-mono text-[0.6rem] tracking-[0.08em] uppercase transition-colors hover:border-accent/40 hover:bg-surface"
            >
              {item.label}
              <ArrowUpRight className="size-3.5 text-muted transition-colors group-hover:text-accent" />
            </Link>
          ))}
          <div className="rounded-sm border border-line bg-surface/40 p-4 font-mono text-[0.55rem] leading-relaxed tracking-[0.04em] text-muted">
            <p className="text-accent">$ env | grep R2</p>
            <p>R2_BUCKET_NAME=kevinadiwiguna</p>
            <p>presign.ttl=300s</p>
            <p>upload.mode=direct-put</p>
          </div>
        </div>
      </div>
    </>
  );
}

function OverviewSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => `stat-${index}`).map((key) => (
          <div
            key={key}
            className="h-32 animate-pulse rounded-sm border border-line bg-surface/40"
          />
        ))}
      </div>
      <div className="h-64 animate-pulse rounded-sm border border-line bg-surface/40" />
    </div>
  );
}
