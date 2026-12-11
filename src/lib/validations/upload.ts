import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "At least 2 characters.")
    .max(80, "Keep it under 80 characters."),
  email: z.email("Enter a valid email address.").max(160),
  message: z
    .string()
    .trim()
    .min(10, "Tell me a little more (10+ characters).")
    .max(5000, "Keep it under 5000 characters."),
  honeypot: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const uploadSchema = z.object({
  folder: z.enum(["projects", "blogs", "avatars"]),
  filename: z
    .string()
    .min(1)
    .max(160)
    .regex(/^[a-zA-Z0-9._-]+$/, "Filename contains unsupported characters."),
  contentType: z.enum([
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/avif",
    "image/gif",
  ]),
});

export type UploadInput = z.infer<typeof uploadSchema>;

export const loginSchema = z.object({
  email: z.email("Enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

export type LoginInput = z.infer<typeof loginSchema>;
