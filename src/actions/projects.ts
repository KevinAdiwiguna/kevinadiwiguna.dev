"use server";

import { revalidatePath } from "next/cache";
import type { Prisma } from "@/generated/prisma/client";
import { assertAdmin, isUniqueConstraintError } from "@/lib/action-auth";
import { type ActionResult, fail, fromZodError, ok } from "@/lib/action-result";
import { formArray, formBoolean, formString, parseJsonField } from "@/lib/form";
import { prisma } from "@/lib/prisma";
import { projectSchema } from "@/lib/validations/project";

function revalidateProjects(slug?: string) {
  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/dashboard/projects");
  if (slug) revalidatePath(`/projects/${slug}`);
}

export async function saveProject(
  _prevState: ActionResult<{ id: string }> | null,
  formData: FormData,
): Promise<ActionResult<{ id: string }>> {
  const unauthorized = await assertAdmin();
  if (unauthorized) return fail(unauthorized);

  const parsed = projectSchema.safeParse({
    title: formString(formData, "title"),
    slug: formString(formData, "slug"),
    summary: formString(formData, "summary"),
    description: parseJsonField(formString(formData, "description")),
    role: formString(formData, "role"),
    year: formString(formData, "year"),
    status: formString(formData, "status"),
    featured: formBoolean(formData, "featured"),
    order: formString(formData, "order") || 0,
    liveUrl: formString(formData, "liveUrl"),
    repoUrl: formString(formData, "repoUrl"),
    thumbnailKey: formString(formData, "thumbnailKey") || undefined,
    thumbnailUrl: formString(formData, "thumbnailUrl"),
    tech: formArray(formData, "tech"),
  });

  if (!parsed.success) return fromZodError(parsed.error);

  const { liveUrl, repoUrl, thumbnailKey, thumbnailUrl, ...data } = parsed.data;
  const id = formString(formData, "id");

  const payload = {
    ...data,
    description: data.description as Prisma.InputJsonValue,
    liveUrl: liveUrl || null,
    repoUrl: repoUrl || null,
    thumbnailKey: thumbnailKey || null,
    thumbnailUrl: thumbnailUrl || null,
  };

  try {
    if (id) {
      const existing = await prisma.project.findUnique({
        where: { id },
        select: { slug: true },
      });
      if (!existing) return fail("Project not found.");

      const project = await prisma.project.update({
        where: { id },
        data: payload,
        select: { id: true, slug: true },
      });
      revalidateProjects(existing.slug);
      revalidateProjects(project.slug);
      return ok({ id: project.id });
    }

    const project = await prisma.project.create({
      data: payload,
      select: { id: true, slug: true },
    });
    revalidateProjects(project.slug);
    return ok({ id: project.id });
  } catch (error) {
    if (isUniqueConstraintError(error)) {
      return fail("That slug is already in use.", {
        slug: ["This slug is already taken."],
      });
    }
    console.error("[actions] saveProject failed", error);
    return fail("Could not save the project. Try again.");
  }
}

export async function deleteProject(id: string): Promise<ActionResult<null>> {
  const unauthorized = await assertAdmin();
  if (unauthorized) return fail(unauthorized);
  if (!id) return fail("Missing project id.");

  try {
    const project = await prisma.project.delete({
      where: { id },
      select: { slug: true },
    });
    revalidateProjects(project.slug);
    return ok(null);
  } catch (error) {
    console.error("[actions] deleteProject failed", error);
    return fail("Could not delete the project.");
  }
}
