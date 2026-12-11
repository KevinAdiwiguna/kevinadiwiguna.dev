"use server";

import { randomUUID } from "node:crypto";
import { assertAdmin } from "@/lib/action-auth";
import { type ActionResult, fail, fromZodError, ok } from "@/lib/action-result";
import {
  createPresignedUpload,
  isR2Configured,
  type PresignedUpload,
} from "@/lib/r2";
import { type UploadInput, uploadSchema } from "@/lib/validations/upload";

export async function createUploadUrl(
  input: UploadInput,
): Promise<ActionResult<PresignedUpload>> {
  const unauthorized = await assertAdmin();
  if (unauthorized) return fail(unauthorized);

  if (!isR2Configured) {
    return fail(
      "Cloudflare R2 is not configured. Add the R2_* environment variables.",
    );
  }

  const parsed = uploadSchema.safeParse(input);
  if (!parsed.success) return fromZodError(parsed.error);

  const extension =
    parsed.data.filename.split(".").pop()?.toLowerCase() ?? "bin";
  const key = `${parsed.data.folder}/${new Date().getFullYear()}/${randomUUID()}.${extension}`;

  try {
    const upload = await createPresignedUpload({
      key,
      contentType: parsed.data.contentType,
    });
    return ok(upload);
  } catch (error) {
    console.error("[actions] createUploadUrl failed", error);
    return fail("Could not create an upload URL.");
  }
}
