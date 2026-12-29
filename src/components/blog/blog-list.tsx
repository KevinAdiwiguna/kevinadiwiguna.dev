"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/components/motion/gsap";
import { formatDate } from "@/lib/content";
import type { BlogView } from "@/lib/data/blogs";

export function BlogList({ blogs }: { blogs: BlogView[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        ".blog-card",
        { opacity: 0, y: 36, clipPath: "inset(0 0 100% 0)" },
        {
          opacity: 1,
          y: 0,
          clipPath: "inset(0 0 0% 0)",
          duration: 0.85,
          stagger: 0.09,
          ease: "expo.out",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 82%",
            once: true,
          },
        },
      );
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      className="grid gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-2"
    >
      {blogs.map((blog, index) => (
        <Link
          key={blog.id}
          href={`/blogs/${blog.slug}`}
          data-cursor
          data-cursor-label="read"
          className="blog-card group flex flex-col justify-between bg-surface/60 p-5 transition-colors hover:bg-surface md:p-7"
        >
          <div>
            <div className="flex items-center justify-between gap-4 font-mono text-[0.55rem] tracking-[0.12em] text-muted uppercase">
              <span className="text-accent">
                {String(index + 1).padStart(2, "0")} / article
              </span>
              <span>
                {blog.publishedAt ? formatDate(blog.publishedAt) : "draft"}
              </span>
            </div>

            <h3 className="mt-5 text-lg leading-snug font-medium tracking-tight text-balance transition-colors group-hover:text-accent md:text-xl">
              {blog.title}
            </h3>
            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">
              {blog.excerpt}
            </p>
          </div>

          <div className="mt-6 flex items-end justify-between gap-4 border-t border-line pt-4">
            <div className="flex flex-wrap gap-1.5">
              {blog.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-line px-2 py-0.5 font-mono text-[0.5rem] tracking-[0.04em] text-muted uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>
            <span className="flex shrink-0 items-center gap-2 font-mono text-[0.55rem] tracking-[0.1em] text-muted uppercase">
              {blog.readingTime} min
              <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
