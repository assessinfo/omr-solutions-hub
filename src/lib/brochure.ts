import { z } from "zod";

/** Brochures that are handed out only after the visitor fills the request form. */
export const gatedBrochures = ["on-screen-marking"] as const;
export type GatedBrochure = (typeof gatedBrochures)[number];

export const brochureRequestSchema = z.object({
  brochure: z.enum(gatedBrochures),
  name: z.string().trim().min(2, "Please enter your name").max(100, "Name is too long"),
  email: z.string().trim().email("Please enter a valid email").max(255, "Email is too long"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ()-]{7,20}$/, "Please enter a valid phone number")
    .refine((v) => v.replace(/\D/g, "").length >= 7, "Please enter a valid phone number"),
  organisation: z.string().trim().max(150, "Organisation name is too long").optional(),
  pagePath: z.string().max(300).optional(),
  /** Honeypot: real visitors never fill this in. */
  website: z.string().max(0).optional(),
});
export type BrochureRequestInput = z.infer<typeof brochureRequestSchema>;
