import { z } from "zod";
import { slugSchema, tiptapJsonSchema } from "./common";

export const blogSchema = z.object({
  title: z.string().trim().min(2, "Title is required.").max(160),
  slug: slugSchema,
  excerpt: z.string().trim().min(10, "Write a short excerpt.").max(400),
  content: tiptapJsonSchema,
  tags: z.array(z.string().trim().min(1)).max(12).default([]),
  published: z.coerce.boolean().default(false),
  coverKey: z.string().max(300).optional(),
  coverUrl: z
    .union([z.url("Enter a valid image URL."), z.literal("")])
    .optional(),
  readingTime: z.coerce.number().int().min(1).max(120).optional(),
});

export type BlogInput = z.infer<typeof blogSchema>;
