import Link from "next/link";
import { ArrowUpRight, BookOpen, FolderKanban, Plus } from "lucide-react";
import { prisma } from "@/lib/db";

export default async function AdminDashboardPage() {
  let projects = 0;
  let posts = 0;
  let drafts = 0;
  try {
    projects = await prisma.project.count({ where: { status: "published" } });
    posts = await prisma.blogPost.count({ where: { status: "published" } });
    drafts = await prisma.blogPost.count({ where: { status: "draft" } });
  } catch {
    // db unavailable
  }

  const stats = [
    { label: "Published projects", value: projects },
    { label: "Published articles", value: posts },
    { label: "Draft articles", value: drafts },
  ];

  return (
    <div>
      <p className="eyebrow">
        <span className="eyebrow-index">Overview</span>
      </p>
      <h1 className="display mt-4 text-3xl md:text-4xl">
        Studio <span className="font-serif-italic">overview.</span>
      </h1>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
        Manage published projects, articles, and site content from one place.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-[22px] border border-border bg-card p-6"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              {stat.label}
            </p>
            <p className="mt-4 font-serif-italic text-5xl leading-none text-foreground">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-[22px] border border-border bg-card p-6">
        <p className="eyebrow">Quick actions</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/admin/projects/new"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-primary"
          >
            <Plus className="h-4 w-4" />
            New project
          </Link>
          <Link
            href="/admin/blog/new"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-border px-5 text-sm font-medium transition-colors hover:border-foreground/30"
          >
            <Plus className="h-4 w-4" />
            New article
          </Link>
          <Link
            href="/admin/projects"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-border px-5 text-sm font-medium transition-colors hover:border-foreground/30"
          >
            <FolderKanban className="h-4 w-4" />
            Projects
          </Link>
          <Link
            href="/admin/blog"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-border px-5 text-sm font-medium transition-colors hover:border-foreground/30"
          >
            <BookOpen className="h-4 w-4" />
            Blog
          </Link>
        </div>
      </div>

      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        View public site
        <ArrowUpRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
