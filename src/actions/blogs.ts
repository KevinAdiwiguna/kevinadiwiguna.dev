"use server";

import { revalidatePath } from "next/cache";
import type { Prisma } from "@/generated/prisma/client";
import { assertAdmin, isUniqueConstraintError } from "@/lib/action-auth";
import { type ActionResult, fail, fromZodError, ok } from "@/lib/action-result";
import { estimateReadingTime } from "@/lib/data/blogs";
import { formArray, formBoolean, formString, parseJsonField } from "@/lib/form";
import { prisma } from "@/lib/prisma";
import { blogSchema } from "@/lib/validations/blog";

function revalidateBlogs(slug?: string) {
  revalidatePath("/");
  revalidatePath("/blogs");
  revalidatePath("/dashboard/blogs");
  if (slug) revalidatePath(`/blogs/${slug}`);
}

export async function saveBlog(
  _prevState: ActionResult<{ id: string }> | null,
  formData: FormData,
): Promise<ActionResult<{ id: string }>> {
  const unauthorized = await assertAdmin();
  if (unauthorized) return fail(unauthorized);

  const parsed = blogSchema.safeParse({
    title: formString(formData, "title"),
    slug: formString(formData, "slug"),
    excerpt: formString(formData, "excerpt"),
    content: parseJsonField(formString(formData, "content")),
    tags: formArray(formData, "tags"),
    published: formBoolean(formData, "published"),
    coverKey: formString(formData, "coverKey") || undefined,
    coverUrl: formString(formData, "coverUrl"),
  });

  if (!parsed.success) return fromZodError(parsed.error);

  const { content, coverKey, coverUrl, published, ...rest } = parsed.data;
  const id = formString(formData, "id");

  const payload = {
    ...rest,
    content: content as Prisma.InputJsonValue,
    coverKey: coverKey || null,
    coverUrl: coverUrl || null,
    published,
    readingTime: estimateReadingTime(content),
  };

  try {
    if (id) {
      const existing = await prisma.blogPost.findUnique({
        where: { id },
        select: { slug: true, publishedAt: true },
      });
      if (!existing) return fail("Article not found.");

      const blog = await prisma.blogPost.update({
        where: { id },
        data: {
          ...payload,
          publishedAt:
            published && !existing.publishedAt
              ? new Date()
              : existing.publishedAt,
        },
        select: { id: true, slug: true },
      });
      revalidateBlogs(existing.slug);
      revalidateBlogs(blog.slug);
      return ok({ id: blog.id });
    }

    const blog = await prisma.blogPost.create({
      data: {
        ...payload,
        publishedAt: published ? new Date() : null,
      },
      select: { id: true, slug: true },
    });
    revalidateBlogs(blog.slug);
    return ok({ id: blog.id });
  } catch (error) {
    if (isUniqueConstraintError(error)) {
      return fail("That slug is already in use.", {
        slug: ["This slug is already taken."],
      });
    }
    console.error("[actions] saveBlog failed", error);
    return fail("Could not save the article. Try again.");
  }
}

export async function deleteBlog(id: string): Promise<ActionResult<null>> {
  const unauthorized = await assertAdmin();
  if (unauthorized) return fail(unauthorized);
  if (!id) return fail("Missing article id.");

  try {
    const blog = await prisma.blogPost.delete({
      where: { id },
      select: { slug: true },
    });
    revalidateBlogs(blog.slug);
    return ok(null);
  } catch (error) {
    console.error("[actions] deleteBlog failed", error);
    return fail("Could not delete the article.");
  }
}
