import type { Metadata } from "next";
import { Suspense } from "react";
import { BlogList } from "@/components/blog/blog-list";
import { PageHero } from "@/components/layout/page-hero";
import { getBlogs } from "@/lib/data/blogs";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Technical articles on Next.js, PostgreSQL, motion engineering, computer vision, and building production software.",
};

export default function BlogsPage() {
  return (
    <>
      <PageHero
        index="05"
        label="Writing"
        title={
          <>
            Technical{" "}
            <span className="font-serif-italic text-accent">writing.</span>
          </>
        }
        description="Long-form notes from the workbench: architecture decisions, motion engineering, computer vision, and the details that only surface in production."
        meta={["Engineering", "Motion", "Postgres", "Next.js"]}
      />
      <section className="container-site py-14 md:py-20">
        <Suspense
          fallback={
            <div className="h-96 animate-pulse rounded-sm border border-line bg-surface/40" />
          }
        >
          <BlogsArchive />
        </Suspense>
      </section>
    </>
  );
}

async function BlogsArchive() {
  const blogs = await getBlogs();
  return (
    <>
      <div className="mb-8 flex items-center justify-between border-b border-line pb-4 font-mono text-[0.62rem] tracking-[0.12em] text-muted uppercase">
        <span>All articles</span>
        <span>{String(blogs.length).padStart(2, "0")} entries</span>
      </div>
      <BlogList blogs={blogs} />
    </>
  );
}
