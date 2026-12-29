"use server";

import { revalidatePath } from "next/cache";
import { assertAdmin } from "@/lib/action-auth";
import { type ActionResult, fail, fromZodError, ok } from "@/lib/action-result";
import { formString } from "@/lib/form";
import { prisma } from "@/lib/prisma";
import { contactSchema } from "@/lib/validations/upload";

export async function submitContact(
  _prevState: ActionResult<null> | null,
  formData: FormData,
): Promise<ActionResult<null>> {
  const honeypot = formString(formData, "honeypot");
  if (honeypot) {
    return ok(null);
  }

  const parsed = contactSchema.safeParse({
    name: formString(formData, "name"),
    email: formString(formData, "email"),
    message: formString(formData, "message"),
  });

  if (!parsed.success) return fromZodError(parsed.error);

  try {
    await prisma.message.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        message: parsed.data.message,
      },
    });
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/messages");
    return ok(null);
  } catch (error) {
    console.error("[actions] submitContact failed", error);
    return fail(
      "Transmission failed. The database is unreachable — try email instead.",
    );
  }
}

export async function toggleMessageRead(
  id: string,
  read: boolean,
): Promise<ActionResult<null>> {
  const unauthorized = await assertAdmin();
  if (unauthorized) return fail(unauthorized);

  try {
    await prisma.message.update({ where: { id }, data: { read } });
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/messages");
    return ok(null);
  } catch (error) {
    console.error("[actions] toggleMessageRead failed", error);
    return fail("Could not update the message.");
  }
}

export async function deleteMessage(id: string): Promise<ActionResult<null>> {
  const unauthorized = await assertAdmin();
  if (unauthorized) return fail(unauthorized);

  try {
    await prisma.message.delete({ where: { id } });
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/messages");
    return ok(null);
  } catch (error) {
    console.error("[actions] deleteMessage failed", error);
    return fail("Could not delete the message.");
  }
}
