import { z } from "zod";

const singleLine = (value: unknown) =>
  typeof value === "string" ? value.trim().replace(/\s+/g, " ") : value;
const messageText = (value: unknown) =>
  typeof value === "string" ? value.trim().replace(/\r\n/g, "\n") : value;

export const contactSchema = z.object({
  name: z.preprocess(
    singleLine,
    z
      .string()
      .min(2, "Please enter at least 2 characters.")
      .max(80, "Please keep your name under 80 characters."),
  ),
  email: z.preprocess(
    singleLine,
    z
      .string()
      .email("Enter a valid email address.")
      .max(160, "Please keep your email under 160 characters."),
  ),
  subject: z.preprocess(
    singleLine,
    z
      .string()
      .min(3, "Please enter a subject.")
      .max(120, "Please keep the subject under 120 characters."),
  ),
  message: z.preprocess(
    messageText,
    z
      .string()
      .min(20, "Please share at least 20 characters.")
      .max(3000, "Please keep the message under 3,000 characters."),
  ),
  website: z.string().max(0, "Automated submission rejected."),
  formStartedAt: z.coerce.number().int().positive(),
  origin: z.string().trim().max(500).optional().default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;

export function contactInputFromFormData(formData: FormData) {
  return {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    subject: String(formData.get("subject") ?? ""),
    message: String(formData.get("message") ?? ""),
    website: String(formData.get("website") ?? ""),
    formStartedAt: String(formData.get("formStartedAt") ?? ""),
    origin: String(formData.get("origin") ?? ""),
  };
}
