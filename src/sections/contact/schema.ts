import { z } from "zod";

export const contactSchema = z.object({
  heading: z.string().min(1, "Heading is required"),
  description: z.string().optional(),
  address: z.string().optional(),
  email: z.string().optional(),
  phone: z.string().optional(),
  primaryButtonText: z.string().optional(),
  consentText: z.string().optional(),
  layout: z
    .enum(["panel", "split", "compact", "blitz-clone", "web-cohort"])
    .optional()
    .default("panel"),
});

export type ContactProps = z.infer<typeof contactSchema>;
