import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your name.")
    .max(100, "Use 100 characters or fewer.")
    .regex(/^[^\r\n]+$/, "Enter your name on one line."),
  email: z.email("Enter a valid email address.").trim().max(254),
  subject: z
    .string()
    .trim()
    .min(3, "Enter a subject.")
    .max(140, "Use 140 characters or fewer.")
    .regex(/^[^\r\n]+$/, "Enter the subject on one line."),
  message: z
    .string()
    .trim()
    .min(10, "Enter at least 10 characters.")
    .max(2000, "Use 2,000 characters or fewer."),
});

export type ContactFields = z.infer<typeof contactSchema>;
