"use server";

import { revalidatePath } from "next/cache";
import { assertAdmin } from "@/lib/action-auth";
import { type ActionResult, fail, fromZodError, ok } from "@/lib/action-result";
import { formBoolean, formLines, formString } from "@/lib/form";
import { prisma } from "@/lib/prisma";
import { experienceSchema } from "@/lib/validations/experience";

function revalidateExperience() {
  revalidatePath("/");
  revalidatePath("/experience");
  revalidatePath("/dashboard/experience");
}

export async function saveExperience(
  _prevState: ActionResult<{ id: string }> | null,
  formData: FormData,
): Promise<ActionResult<{ id: string }>> {
  const unauthorized = await assertAdmin();
  if (unauthorized) return fail(unauthorized);

  const endDate = formString(formData, "endDate");
  const url = formString(formData, "url");

  const parsed = experienceSchema.safeParse({
    company: formString(formData, "company"),
    role: formString(formData, "role"),
    location: formString(formData, "location"),
    startDate: formString(formData, "startDate"),
    endDate: endDate || undefined,
    current: formBoolean(formData, "current"),
    description: formString(formData, "description"),
    highlights: formLines(formData, "highlights"),
    url,
    order: formString(formData, "order") || 0,
  });

  if (!parsed.success) return fromZodError(parsed.error);

  const { url: parsedUrl, ...rest } = parsed.data;
  const payload = {
    ...rest,
    location: rest.location || null,
    endDate: rest.current ? null : (rest.endDate ?? null),
    url: parsedUrl || null,
  };

  const id = formString(formData, "id");

  try {
    if (id) {
      const experience = await prisma.experience.update({
        where: { id },
        data: payload,
        select: { id: true },
      });
      revalidateExperience();
      return ok({ id: experience.id });
    }

    const experience = await prisma.experience.create({
      data: payload,
      select: { id: true },
    });
    revalidateExperience();
    return ok({ id: experience.id });
  } catch (error) {
    console.error("[actions] saveExperience failed", error);
    return fail("Could not save the experience entry.");
  }
}

export async function deleteExperience(
  id: string,
): Promise<ActionResult<null>> {
  const unauthorized = await assertAdmin();
  if (unauthorized) return fail(unauthorized);
  if (!id) return fail("Missing experience id.");

  try {
    await prisma.experience.delete({ where: { id } });
    revalidateExperience();
    return ok(null);
  } catch (error) {
    console.error("[actions] deleteExperience failed", error);
    return fail("Could not delete the experience entry.");
  }
}
