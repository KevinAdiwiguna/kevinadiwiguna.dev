import { z } from "zod";
import { slugSchema, techArraySchema, tiptapJsonSchema } from "./common";

export const projectSchema = z.object({
  title: z.string().trim().min(2, "Title is required.").max(120),
  slug: slugSchema,
  summary: z.string().trim().min(10, "Write a short summary.").max(320),
  description: tiptapJsonSchema,
  role: z.string().trim().min(2, "Role is required.").max(120),
  year: z.coerce
    .number()
    .int()
    .min(2000, "Year is too early.")
    .max(2100, "Year is too far ahead."),
  status: z.enum(["DRAFT", "PUBLISHED"]),
  featured: z.coerce.boolean().default(false),
  order: z.coerce.number().int().min(0).max(999).default(0),
  liveUrl: z.union([z.url("Enter a valid URL."), z.literal("")]).optional(),
  repoUrl: z.union([z.url("Enter a valid URL."), z.literal("")]).optional(),
  thumbnailKey: z.string().max(300).optional(),
  thumbnailUrl: z
    .union([z.url("Enter a valid image URL."), z.literal("")])
    .optional(),
  tech: techArraySchema,
});

export type ProjectInput = z.infer<typeof projectSchema>;
