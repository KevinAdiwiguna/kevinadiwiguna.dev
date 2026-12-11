"use client";

import { createUploadUrl } from "@/actions/upload";
import type { UploadInput } from "@/lib/validations/upload";

const ALLOWED = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
]);

export type UploadedFile = {
  key: string;
  publicUrl: string;
};

export async function uploadFile(
  file: File,
  folder: UploadInput["folder"],
): Promise<UploadedFile> {
  if (!ALLOWED.has(file.type)) {
    throw new Error(
      "Unsupported image type. Use JPEG, PNG, WebP, AVIF, or GIF.",
    );
  }

  const response = await createUploadUrl({
    folder,
    filename: file.name,
    contentType: file.type as UploadInput["contentType"],
  });

  if (!response.success) {
    throw new Error(response.error);
  }

  const upload = await fetch(response.data.uploadUrl, {
    method: "PUT",
    headers: { "Content-Type": file.type },
    body: file,
  });

  if (!upload.ok) {
    throw new Error(`Upload failed with status ${upload.status}.`);
  }

  return { key: response.data.key, publicUrl: response.data.publicUrl };
}
