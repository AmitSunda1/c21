import { z } from "zod";

export const faqItemSchema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
});

export const faqSchema = z.object({
  kicker: z.string().optional(),
  heading: z.string().min(1, "Heading is required"),
  description: z.string().optional(),
  ctaText: z.string().optional(),
  ctaHref: z.string().optional(),
  items: z.array(faqItemSchema).min(1).max(12),
  layout: z
    .enum([
      "accordion",
      "authantimate",
      "two-column",
      "blitz-clone",
      "web-cohort",
    ])
    .optional()
    .default("accordion"),
});

export type FAQProps = z.infer<typeof faqSchema>;
export type FAQItem = z.infer<typeof faqItemSchema>;
