import { z } from "zod";

export const aboutItemSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
});

export const aboutSchema = z.object({
  badge: z.string().optional(),
  heading: z.string().min(1, "Heading is required"),
  highlight: z.string().optional(),
  description: z.string().optional(),
  imageUrl: z.string().optional(),
  items: z.array(aboutItemSchema).min(1).max(4),
  ctaText: z.string().optional(),
  ctaHref: z.string().optional(),
  layout: z
    .enum(["split", "authantimate", "stacked", "blitz-clone", "web-cohort"])
    .optional()
    .default("split"),
});

export type AboutProps = z.infer<typeof aboutSchema>;
export type AboutItem = z.infer<typeof aboutItemSchema>;
