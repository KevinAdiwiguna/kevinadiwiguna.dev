import { ExternalLink, Pencil } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { DeleteButton } from "@/components/dashboard/delete-button";
import { DashboardPageHeader } from "@/components/dashboard/page-header";
import { formatDate } from "@/lib/content";
import { getAdminBlogs } from "@/lib/data/admin";
import { cn } from "@/lib/utils";

export default function AdminBlogsPage() {
  return (
    <div>
      <DashboardPageHeader
        index="05"
        title="Articles"
        description="Write technical articles with the Tiptap editor and upload covers to R2."
        action={{ href: "/dashboard/blogs/new", label: "new article" }}
      />
      <Suspense
        fallback={
          <div className="h-72 animate-pulse rounded-sm border border-line bg-surface/40" />
        }
      >
        <BlogsTable />
      </Suspense>
    </div>
  );
}

async function BlogsTable() {
  const blogs = await getAdminBlogs();

  if (blogs.length === 0) {
    return (
      <div className="rounded-sm border border-dashed border-line-strong bg-surface/30 px-6 py-16 text-center">
        <p className="font-mono text-xs text-muted">
          No articles yet. Write the first one.
        </p>
        <Link
          href="/dashboard/blogs/new"
          className="mt-4 inline-flex h-9 items-center bg-accent px-4 font-mono text-[0.55rem] tracking-[0.12em] text-accent-foreground uppercase"
        >
          write now
        </Link>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-sm border border-line">
      <table className="w-full min-w-[720px] border-collapse text-left">
        <thead>
          <tr className="border-b border-line bg-surface/60 font-mono text-[0.52rem] tracking-[0.12em] text-muted uppercase">
            <th className="px-4 py-3 font-normal">article</th>
            <th className="px-4 py-3 font-normal">status</th>
            <th className="px-4 py-3 font-normal">read</th>
            <th className="px-4 py-3 font-normal">published</th>
            <th className="px-4 py-3 text-right font-normal">actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {blogs.map((blog) => (
            <tr key={blog.id} className="hover:bg-surface/40">
              <td className="px-4 py-3">
                <p className="max-w-md truncate text-sm font-medium">
                  {blog.title}
                </p>
                <p className="mt-0.5 font-mono text-[0.52rem] text-muted">
                  /{blog.slug}
                </p>
              </td>
              <td className="px-4 py-3">
                <span
                  className={cn(
                    "rounded-full border px-2 py-0.5 font-mono text-[0.48rem] tracking-[0.1em] uppercase",
                    blog.published
                      ? "border-accent/30 text-accent"
                      : "border-line text-muted",
                  )}
                >
                  {blog.published ? "published" : "draft"}
                </span>
              </td>
              <td className="px-4 py-3 font-mono text-[0.58rem] text-muted">
                {blog.readingTime} min
              </td>
              <td className="px-4 py-3 font-mono text-[0.55rem] text-muted">
                {blog.publishedAt ? formatDate(blog.publishedAt) : "—"}
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center justify-end gap-1.5">
                  {blog.published ? (
                    <Link
                      href={`/blogs/${blog.slug}`}
                      target="_blank"
                      aria-label="View article"
                      className="flex size-8 items-center justify-center rounded-sm border border-line text-muted transition-colors hover:border-accent hover:text-accent"
                    >
                      <ExternalLink className="size-3.5" />
                    </Link>
                  ) : null}
                  <Link
                    href={`/dashboard/blogs/${blog.id}/edit`}
                    aria-label="Edit article"
                    className="flex size-8 items-center justify-center rounded-sm border border-line text-muted transition-colors hover:border-accent hover:text-accent"
                  >
                    <Pencil className="size-3.5" />
                  </Link>
                  <DeleteButton type="blog" id={blog.id} label="article" />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
