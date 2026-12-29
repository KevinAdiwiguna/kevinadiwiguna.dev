import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/db";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { fallbackArticles } from "@/lib/content/fallback";

type ArticleDetail = {
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  readingTime: number;
};

function fromFallback(slug: string): ArticleDetail | null {
  const entry = fallbackArticles.find((a) => a.slug === slug);
  if (!entry) return null;
  return {
    title: entry.title,
    excerpt: entry.excerpt,
    content: entry.content,
    category: entry.category,
    date: entry.date,
    readingTime: entry.readingTime,
  };
}

async function getArticle(slug: string): Promise<ArticleDetail | null> {
  try {
    const post = await prisma.blogPost.findUnique({ where: { slug } });
    if (post && post.status === "published") {
      return {
        title: post.title,
        excerpt: post.excerpt ?? "",
        content: post.content,
        category: "Article",
        date: post.publishedAt
          ? post.publishedAt.toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })
          : "",
        readingTime: post.readingTime ?? 0,
      };
    }
  } catch {
    // fall through to curated content
  }
  return fromFallback(slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const post = await prisma.blogPost.findUnique({ where: { slug } });
    if (post) {
      return {
        title: post.seoTitle ?? post.title,
        description: post.seoDescription ?? post.excerpt ?? undefined,
        openGraph: {
          title: post.seoTitle ?? post.title,
          description: post.seoDescription ?? post.excerpt ?? undefined,
          images: post.ogImage ? [post.ogImage] : undefined,
        },
      };
    }
  } catch {
    // ignore
  }
  const entry = fallbackArticles.find((a) => a.slug === slug);
  if (!entry) return { title: "Writing" };
  return { title: entry.title, description: entry.excerpt };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">
        <article className="mx-auto max-w-3xl px-5 pt-12 pb-20 sm:px-8 md:pt-16">
          <Link
            href="/writing"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            All writing
          </Link>

          <header className="mt-10 border-b border-border pb-10">
            <p className="eyebrow">
              <span className="eyebrow-index">{article.category}</span>
              {article.date && (
                <>
                  <span aria-hidden="true">/</span>
                  <span>{article.date}</span>
                </>
              )}
              <span aria-hidden="true">/</span>
              <span>{article.readingTime} min read</span>
            </p>
            <h1 className="display mt-5 max-w-2xl text-[clamp(2rem,4.4vw,3.1rem)]">
              {article.title}
            </h1>
            {article.excerpt && (
              <p className="mt-6 text-[17px] leading-relaxed text-ink-soft">
                {article.excerpt}
              </p>
            )}
          </header>

          <div className="article-body mt-10">
            {article.content.split("\n\n").map((block, i) => (
              <p key={i} className="whitespace-pre-wrap">
                {block}
              </p>
            ))}
          </div>

          <div className="mt-14 border-t border-border pt-8">
            <Link
              href="/writing"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to all writing
            </Link>
          </div>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
