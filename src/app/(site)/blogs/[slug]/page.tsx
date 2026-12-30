import { ArrowLeft, Clock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CertificateCard } from "@/components/blog/certificate-card";
import { TiptapRenderer } from "@/components/blog/tiptap-renderer";
import { ArticleReveal } from "@/components/motion/article-reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { getCertificateBySlug } from "@/lib/certificates";
import { formatDate, siteConfig } from "@/lib/content";
import { getBlogBySlug } from "@/lib/data/blogs";
import { blogPostingJsonLd, socialMeta } from "@/lib/seo";

type PageParams = { params: Promise<{ slug: string }> };

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);
  if (!blog) {
    return {
      title: "Article not found",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: blog.title,
    description: blog.excerpt,
    keywords: blog.tags,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    ...socialMeta({
      title: blog.title,
      description: blog.excerpt,
      path: `/blogs/${slug}`,
      type: "article",
      image: blog.coverUrl,
      publishedTime: blog.publishedAt?.toISOString(),
      modifiedTime: blog.updatedAt.toISOString(),
      tags: blog.tags,
    }),
  };
}

export default function BlogDetailPage({ params }: PageParams) {
  return (
    <Suspense
      fallback={
        <div className="container-site py-20">
          <div className="h-8 w-32 animate-pulse rounded bg-surface-2" />
          <div className="mt-10 h-24 w-3/4 animate-pulse rounded bg-surface-2" />
        </div>
      }
    >
      <BlogDetail params={params} />
    </Suspense>
  );
}

async function BlogDetail({ params }: PageParams) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);
  if (!blog) notFound();
  const certificate = getCertificateBySlug(slug);

  return (
    <article className="pb-20">
      <JsonLd data={blogPostingJsonLd(blog, slug)} />
      <header className="border-b border-line pt-10 pb-12 md:pt-14 md:pb-16">
        <div className="container-site">
          <Link
            href="/blogs"
            className="group mb-10 inline-flex items-center gap-2 font-mono text-[0.58rem] tracking-[0.14em] text-muted uppercase transition-colors hover:text-accent"
          >
            <ArrowLeft className="size-3 transition-transform group-hover:-translate-x-0.5" />
            All writing
          </Link>

          <div className="max-w-4xl">
            <div className="eyebrow mb-6">
              <span className="eyebrow-index">Article</span>
              <span aria-hidden>/</span>
              <span>
                {blog.publishedAt ? formatDate(blog.publishedAt) : "Draft"}
              </span>
              <span aria-hidden>/</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-3" />
                {blog.readingTime} min read
              </span>
            </div>

            <h1 className="display-xl text-[clamp(2.2rem,5.2vw,4rem)]">
              {blog.title}
            </h1>
            <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-foreground/70 md:text-base">
              {blog.excerpt}
            </p>

            <ul className="mt-7 flex flex-wrap gap-2">
              {blog.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.52rem] tracking-[0.06em] text-muted uppercase"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      {blog.coverUrl ? (
        <div className="container-site pt-10">
          {/* biome-ignore lint/performance/noImgElement: remote R2 cover with unknown dimensions */}
          <img
            src={blog.coverUrl}
            alt={blog.title}
            className="aspect-[16/8] w-full rounded-[24px] border border-line object-cover"
          />
        </div>
      ) : null}

      <div className="container-site pt-10 md:pt-14">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.28fr]">
          <div className="mx-auto w-full max-w-3xl lg:mx-0">
            <ArticleReveal>
              <TiptapRenderer content={blog.content} />
            </ArticleReveal>
            {certificate ? <CertificateCard certificate={certificate} /> : null}
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-6 border-l border-line pl-6">
              <div>
                <p className="eyebrow">Details</p>
                <dl className="mt-3 space-y-2 font-mono text-[0.55rem] tracking-[0.06em] uppercase">
                  <div className="flex justify-between gap-2 border-b border-line pb-2">
                    <dt className="text-muted">words</dt>
                    <dd>{blog.readingTime * 220}+</dd>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-line pb-2">
                    <dt className="text-muted">read</dt>
                    <dd>{blog.readingTime} min</dd>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-line pb-2">
                    <dt className="text-muted">state</dt>
                    <dd className="text-accent">
                      {blog.published ? "published" : "draft"}
                    </dd>
                  </div>
                  {certificate ? (
                    <div className="flex justify-between gap-2 border-b border-line pb-2">
                      <dt className="text-muted">sertifikat</dt>
                      <dd>
                        <a
                          href={certificate.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-accent hover:underline"
                        >
                          PDF ↗
                        </a>
                      </dd>
                    </div>
                  ) : null}
                </dl>
              </div>
              <p className="font-mono text-[0.55rem] leading-relaxed text-muted">
                Spotted an error or want to discuss the implementation?{" "}
                <a
                  href="/#contact"
                  className="border-b border-accent/40 text-accent hover:border-accent"
                >
                  send a packet
                </a>
                .
              </p>
            </div>
          </aside>
        </div>

        <div className="mt-16 border-t border-line pt-6">
          <Link
            href="/blogs"
            className="group inline-flex items-center gap-2 font-mono text-[0.58rem] tracking-[0.14em] text-muted uppercase transition-colors hover:text-accent"
          >
            <ArrowLeft className="size-3 transition-transform group-hover:-translate-x-0.5" />
            Back to all writing
          </Link>
        </div>
      </div>
    </article>
  );
}
