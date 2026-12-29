"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

type PostRow = { id: string; title: string; status?: string };

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<PostRow[]>([]);

  useEffect(() => {
    fetch("/api/admin/blog")
      .then((r) => (r.ok ? r.json() : []))
      .then((data: unknown) => setPosts(Array.isArray(data) ? (data as PostRow[]) : []))
      .catch(() => setPosts([]));
  }, []);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">
            <span className="eyebrow-index">Content</span>
          </p>
          <h1 className="display mt-3 text-3xl md:text-4xl">
            Writing
          </h1>
        </div>
        <Link
          href="/admin/blog/new"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-primary"
        >
          <Plus className="h-4 w-4" />
          New article
        </Link>
      </div>

      <Reveal>
        <div className="mt-8 overflow-hidden rounded-[22px] border border-border bg-card">
          {posts.length === 0 ? (
            <div className="px-6 py-14 text-center">
              <p className="font-serif-italic text-2xl text-muted-foreground">
                No articles yet.
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Drafts and published articles will appear here.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {posts.map((p) => (
                <li
                  key={p.id}
                  className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-background/60"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span className="truncate text-sm font-medium">{p.title}</span>
                    {p.status && (
                      <span className="hidden rounded-full border border-border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground sm:inline">
                        {p.status}
                      </span>
                    )}
                  </div>
                  <Link
                    href={`/admin/blog/${p.id}/edit`}
                    className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                  >
                    Edit
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Reveal>
    </div>
  );
}
