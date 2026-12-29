import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { prisma } from "@/lib/db";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { PageIntro } from "@/components/layout/page-intro";
import { Reveal } from "@/components/ui/reveal";
import { fallbackArticles } from "@/lib/content/fallback";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Essays and notes by Ida Bagus Kevin Adiwiguna on architecture, security, and building reliable software.",
};

type ArticleCard = {
  slug: string;
  index: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readingTime: number;
};

type DbPostRow = {
  slug: string;
  title: string;
  excerpt: string | null;
  publishedAt: Date | null;
  readingTime: number | null;
};

export default async function WritingPage() {
  let dbPosts: DbPostRow[] = [];
  try {
    const rows: DbPostRow[] = await prisma.blogPost.findMany({
      where: { status: "published" },
      orderBy: { publishedAt: "desc" },
      select: { slug: true, title: true, excerpt: true, publishedAt: true, readingTime: true },
    });
    dbPosts = rows;
  } catch {
    dbPosts = [];
  }

  const posts: ArticleCard[] =
    dbPosts.length > 0
      ? dbPosts.map((p: DbPostRow, i: number) => ({
          slug: p.slug,
          index: String(i + 1).padStart(2, "0"),
          title: p.title,
          excerpt: p.excerpt ?? "",
          category: "Article",
          date: p.publishedAt ? String(p.publishedAt.getFullYear()) : "",
          readingTime: p.readingTime ?? 0,
        }))
      : fallbackArticles;

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">
        <PageIntro
          index="02"
          label="Writing"
          title={
            <>
              Notes on <span className="font-serif-italic">craft &amp; systems.</span>
            </>
          }
          description="Occasional long-form writing on software architecture, security, databases, and developer experience."
        />

        <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 md:py-20">
          <ul className="border-t border-border">
            {posts.map((p) => (
              <Reveal key={p.slug}>
                <li>
                  <Link
                    href={`/writing/${p.slug}`}
                    className="group grid gap-4 border-b border-border py-8 md:grid-cols-[88px_1fr_auto] md:items-start md:gap-8"
                  >
                    <span className="font-serif-italic text-3xl text-muted-foreground">
                      {p.index}
                    </span>
                    <div className="max-w-3xl">
                      <p className="eyebrow">
                        <span className="eyebrow-index">{p.category}</span>
                        {p.date && (
                          <>
                            <span aria-hidden="true">/</span>
                            <span>{p.date}</span>
                          </>
                        )}
                        <span aria-hidden="true">/</span>
                        <span>{p.readingTime} min read</span>
                      </p>
                      <h2 className="mt-3 text-2xl font-medium leading-snug tracking-[-0.025em] transition-colors group-hover:text-primary sm:text-[1.65rem]">
                        {p.title}
                      </h2>
                      {p.excerpt && (
                        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
                          {p.excerpt}
                        </p>
                      )}
                    </div>
                    <span className="hidden h-10 w-10 items-center justify-center rounded-full border border-border transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground md:inline-flex">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </Link>
                </li>
              </Reveal>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
