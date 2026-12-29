import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BlogForm } from "@/components/dashboard/blog-form";
import { DashboardPageHeader } from "@/components/dashboard/page-header";
import { getAdminBlog } from "@/lib/data/admin";

type EditBlogPageProps = {
  params: Promise<{ id: string }>;
};

export default function EditBlogPage({ params }: EditBlogPageProps) {
  return (
    <Suspense fallback={<EditBlogSkeleton />}>
      <EditBlog params={params} />
    </Suspense>
  );
}

async function EditBlog({ params }: EditBlogPageProps) {
  const { id } = await params;
  const blog = await getAdminBlog(id);
  if (!blog) notFound();

  return (
    <div>
      <DashboardPageHeader
        index="05"
        title={`Edit: ${blog.title}`}
        description={`${blog.published ? "Published" : "Draft"} — ${blog.readingTime} min read.`}
      />
      <BlogForm blog={blog} />
    </div>
  );
}

function EditBlogSkeleton() {
  return (
    <div className="space-y-6">
      <div className="h-10 w-64 animate-pulse rounded-sm bg-surface-2" />
      <div className="h-96 animate-pulse rounded-sm border border-line bg-surface/40" />
    </div>
  );
}
