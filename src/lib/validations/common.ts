import { z } from "zod";

/** Minimal structural validation for Tiptap JSON documents. */
export const tiptapJsonSchema = z.object({
  type: z.literal("doc"),
  content: z.array(z.unknown()).optional(),
});

export type TiptapJson = z.infer<typeof tiptapJsonSchema>;

export const slugSchema = z
  .string()
  .min(2, "Slug is too short.")
  .max(80, "Slug is too long.")
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Use lowercase letters, numbers and single hyphens.",
  );

export const techArraySchema = z
  .array(z.string().trim().min(1))
  .max(30)
  .default([]);
