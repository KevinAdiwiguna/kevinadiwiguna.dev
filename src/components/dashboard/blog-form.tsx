"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { saveBlog } from "@/actions/blogs";
import {
  FormField,
  FormSection,
  SubmitBar,
} from "@/components/dashboard/form-primitives";
import { ImageUploader } from "@/components/dashboard/image-uploader";
import { TiptapEditor } from "@/components/editor/tiptap-editor";
import type { ActionResult } from "@/lib/action-result";

type BlogFormData = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: unknown;
  tags: string[];
  published: boolean;
  coverKey: string | null;
  coverUrl: string | null;
  readingTime: number;
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function BlogForm({ blog }: { blog?: BlogFormData }) {
  const router = useRouter();
  const [state, action, pending] = useActionState<
    ActionResult<{ id: string }> | null,
    FormData
  >(saveBlog, null);

  const [title, setTitle] = useState(blog?.title ?? "");
  const [slug, setSlug] = useState(blog?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(blog));
  const [published, setPublished] = useState(blog?.published ?? false);

  useEffect(() => {
    if (state?.success) {
      router.push("/dashboard/blogs");
      router.refresh();
    }
  }, [state, router]);

  const errors = state?.success === false ? state.fieldErrors : null;

  return (
    <form action={action} className="space-y-6">
      {blog ? <input type="hidden" name="id" value={blog.id} /> : null}

      <div className="grid gap-6 lg:grid-cols-[1.55fr_0.75fr]">
        <div className="space-y-6">
          <FormSection title="article.meta" command="required">
            <FormField label="Title" htmlFor="title" error={errors?.title}>
              <input
                id="title"
                name="title"
                required
                value={title}
                onChange={(event) => {
                  const value = event.target.value;
                  setTitle(value);
                  if (!slugTouched) setSlug(slugify(value));
                }}
                className="h-11 w-full rounded-sm border border-line bg-background/60 px-3 text-base outline-none transition-colors focus:border-accent"
                placeholder="Scrollytelling without jank"
              />
            </FormField>

            <FormField
              label="Slug"
              htmlFor="slug"
              hint="lowercase-hyphen"
              error={errors?.slug}
            >
              <input
                id="slug"
                name="slug"
                required
                value={slug}
                onChange={(event) => {
                  setSlugTouched(true);
                  setSlug(event.target.value);
                }}
                className="h-11 w-full rounded-sm border border-line bg-background/60 px-3 font-mono text-sm outline-none transition-colors focus:border-accent"
                placeholder="scrollytelling-without-jank"
              />
            </FormField>

            <FormField
              label="Excerpt"
              htmlFor="excerpt"
              hint="max 400"
              error={errors?.excerpt}
            >
              <textarea
                id="excerpt"
                name="excerpt"
                required
                rows={3}
                defaultValue={blog?.excerpt ?? ""}
                className="w-full resize-y rounded-sm border border-line bg-background/60 px-3 py-2.5 text-sm leading-relaxed outline-none transition-colors focus:border-accent"
              />
            </FormField>

            <FormField
              label="Tags"
              htmlFor="tags"
              hint="comma separated"
              error={errors?.tags}
            >
              <input
                id="tags"
                name="tags"
                defaultValue={blog?.tags.join(", ") ?? ""}
                className="h-11 w-full rounded-sm border border-line bg-background/60 px-3 font-mono text-sm outline-none transition-colors focus:border-accent"
                placeholder="Next.js, PostgreSQL, Motion"
              />
            </FormField>
          </FormSection>

          <FormSection title="article.body" command="tiptap json → postgres">
            <TiptapEditor
              name="content"
              label="Content"
              folder="blogs"
              initialContent={
                (blog?.content as Record<string, unknown> | undefined) ?? null
              }
            />
            {errors?.content ? (
              <p className="font-mono text-[0.58rem] text-danger">
                {errors.content[0]}
              </p>
            ) : null}
          </FormSection>
        </div>

        <div className="space-y-6">
          <FormSection title="publish.state">
            <label className="flex cursor-pointer items-center justify-between rounded-sm border border-line bg-background/40 px-3 py-2.5">
              <span className="font-mono text-[0.6rem] tracking-[0.1em] text-muted uppercase">
                publish now
              </span>
              <input
                type="checkbox"
                name="published"
                checked={published}
                onChange={(event) => setPublished(event.target.checked)}
                className="size-4 accent-[var(--accent)]"
              />
            </label>
            <div className="rounded-sm border border-line bg-background/30 p-3 font-mono text-[0.55rem] leading-relaxed tracking-[0.04em] text-muted">
              <p className="text-accent">status:</p>
              <p>
                {published
                  ? "Published immediately. Reading time is calculated server-side."
                  : "Saved as draft. Only visible in the dashboard."}
              </p>
              {blog ? (
                <p className="mt-2 text-muted/60">
                  existing reading time: {blog.readingTime} min
                </p>
              ) : null}
            </div>
          </FormSection>

          <FormSection title="cover image">
            <ImageUploader
              folder="blogs"
              label="Cover"
              nameKey="coverKey"
              nameUrl="coverUrl"
              initialKey={blog?.coverKey}
              initialUrl={blog?.coverUrl}
            />
          </FormSection>
        </div>
      </div>

      <SubmitBar
        pending={pending}
        error={state?.success === false ? state.error : null}
        cancelHref="/dashboard/blogs"
        submitLabel={blog ? "update article" : "create article"}
      />
    </form>
  );
}
