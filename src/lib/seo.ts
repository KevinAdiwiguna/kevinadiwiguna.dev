import type { Metadata } from "next";
import { siteConfig } from "@/lib/content";
import type { BlogView } from "@/lib/data/blogs";
import type { ProjectView } from "@/lib/data/projects";

export const SITE_URL = siteConfig.url;
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name} — ${siteConfig.role}`,
};

export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//.test(path)) return path;
  return new URL(path, SITE_URL).toString();
}

function imageFor(image?: string | null) {
  if (!image) return OG_IMAGE;
  return {
    url: absoluteUrl(image),
    alt: `${siteConfig.name} — ${siteConfig.role}`,
  };
}

/**
 * Canonical URL + Open Graph + Twitter/X card metadata shared by every page.
 * Next.js replaces `openGraph` / `twitter` wholesale when a child segment
 * defines them, so each page must provide its own copy.
 */
export function socialMeta({
  title,
  description,
  path,
  image,
  type = "website",
  publishedTime,
  modifiedTime,
  tags,
}: {
  title: string;
  description: string;
  path: string;
  image?: string | null;
  type?: "website" | "article" | "profile";
  publishedTime?: string;
  modifiedTime?: string;
  tags?: string[];
}): Pick<Metadata, "alternates" | "openGraph" | "twitter"> {
  const url = absoluteUrl(path);
  const img = imageFor(image);

  return {
    alternates: { canonical: path },
    openGraph: {
      type,
      url,
      siteName: `${siteConfig.shortName} — Portfolio`,
      locale: "en_US",
      title,
      description,
      images: [img],
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      ...(tags && tags.length > 0 ? { tags } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [img.url],
    },
  };
}

/* -------------------------------------------------------------------------- */
/* JSON-LD (schema.org)                                                       */
/* -------------------------------------------------------------------------- */

export function personJsonLd() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: siteConfig.name,
    alternateName: "Kevin Adiwiguna",
    url: SITE_URL,
    jobTitle: "Full-Stack Software Engineer & Web Developer",
    description: siteConfig.bio,
    email: `mailto:${siteConfig.email}`,
    image: absoluteUrl("/og.png"),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mataram",
      addressRegion: "West Nusa Tenggara",
      addressCountry: "ID",
    },
    sameAs: siteConfig.socials.map((social) => social.href),
    knowsAbout: [
      "Web Development",
      "Next.js",
      "TypeScript",
      "React",
      "PostgreSQL",
      "Prisma",
      "Cybersecurity",
      "Vulnerability Research",
      "Responsible Disclosure",
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: `${siteConfig.name} — Portfolio`,
    description: siteConfig.bio,
    inLanguage: "en",
    publisher: { "@id": PERSON_ID },
    author: { "@id": PERSON_ID },
  };
}

export function siteGraphJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [personJsonLd(), websiteJsonLd()],
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function blogPostingJsonLd(blog: BlogView, slug: string) {
  const url = absoluteUrl(`/blogs/${slug}`);
  const published = (blog.publishedAt ?? blog.createdAt).toISOString();
  const modified = (
    blog.updatedAt ??
    blog.publishedAt ??
    blog.createdAt
  ).toISOString();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: blog.title,
        description: blog.excerpt,
        url,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        datePublished: published,
        dateModified: modified,
        inLanguage: "id",
        author: { "@id": PERSON_ID },
        publisher: { "@id": PERSON_ID },
        image: [absoluteUrl(blog.coverUrl ?? "/og.png")],
        keywords: blog.tags.join(", "),
        articleSection: blog.tags[0] ?? "Writing",
        isAccessibleForFree: true,
        timeRequired: `PT${Math.max(1, blog.readingTime)}M`,
      },
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Writing", path: "/blogs" },
        { name: blog.title, path: `/blogs/${slug}` },
      ]),
    ],
  };
}

export function projectJsonLd(project: ProjectView, slug: string) {
  const url = absoluteUrl(`/projects/${slug}`);
  const links = [project.liveUrl, project.repoUrl].filter(
    (value): value is string => Boolean(value),
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#project`,
        name: project.title,
        headline: project.title,
        description: project.summary,
        url,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        creator: { "@id": PERSON_ID },
        author: { "@id": PERSON_ID },
        dateCreated: project.createdAt.toISOString(),
        dateModified: project.updatedAt.toISOString(),
        datePublished: project.createdAt.toISOString(),
        genre: project.status === "PUBLISHED" ? "Case study" : "Project",
        keywords: project.tech.join(", "),
        image: [absoluteUrl(project.thumbnailUrl ?? "/og.png")],
        ...(links.length > 0 ? { sameAs: links } : {}),
      },
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects" },
        { name: project.title, path: `/projects/${slug}` },
      ]),
    ],
  };
}

export function collectionPageJsonLd({
  name,
  description,
  path,
  items,
}: {
  name: string;
  description: string;
  path: string;
  items: Array<{ name: string; path: string }>;
}) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#collection`,
        url,
        name,
        description,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": PERSON_ID },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: items.length,
          itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            url: absoluteUrl(item.path),
          })),
        },
      },
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name, path },
      ]),
    ],
  };
}
