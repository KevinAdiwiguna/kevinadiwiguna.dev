import { z } from "zod";

export const experienceSchema = z
  .object({
    company: z.string().trim().min(2, "Company is required.").max(120),
    role: z.string().trim().min(2, "Role is required.").max(120),
    location: z.string().trim().max(120).optional(),
    startDate: z.coerce.date({ message: "Enter a valid start month." }),
    endDate: z.coerce.date().optional(),
    current: z.coerce.boolean().default(false),
    description: z.string().trim().min(10, "Describe the role.").max(2000),
    highlights: z.array(z.string().trim().min(1)).max(12).default([]),
    url: z.union([z.url("Enter a valid URL."), z.literal("")]).optional(),
    order: z.coerce.number().int().min(0).max(999).default(0),
  })
  .refine((value) => value.current || Boolean(value.endDate), {
    message: "End month is required unless this is your current role.",
    path: ["endDate"],
  });

export type ExperienceInput = z.infer<typeof experienceSchema>;
