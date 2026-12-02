import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(120, "Name is too long"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .max(254, "Email address is too long"),
  projectType: z.string().trim().max(100).optional(),
  budget: z.string().trim().max(100).optional(),
  timeline: z.string().trim().max(100).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Please provide a little more detail (at least 10 characters)")
    .max(4000, "Message is too long"),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export interface ContactState {
  formData: ContactFormData;
  status: "idle" | "submitting" | "success" | "error";
  errorMessage: string | null;
}
