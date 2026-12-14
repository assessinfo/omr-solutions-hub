import { z } from "zod";

export const partnerTypes = ["Reseller", "Implementation partner", "Referral partner", "Other"] as const;
export const partnerInterests = ["OMR scanners", "OMR software", "Printing services", "Online examinations", "Document management", "Assessment & digitisation services"] as const;
export const partnerNotificationSubject = "Partner Application";
export const partnerApplicationSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  email: z.string().trim().email("Please enter a valid email address").max(255),
  phone: z.string().trim().regex(/^\+?[0-9 ()-]{7,20}$/, "Please enter a valid phone number").refine(v => v.replace(/\D/g, "").length >= 7, "Please enter a valid phone number"),
  company: z.string().trim().min(2, "Please enter your company name").max(150),
  location: z.string().trim().min(2, "Please enter your city and country").max(150),
  partnerType: z.enum(partnerTypes),
  interests: z.array(z.enum(partnerInterests)).min(1, "Choose at least one area of interest").max(6),
  businessWebsite: z.union([z.literal(""), z.string().trim().url("Enter a full website address, including https://").max(300).refine(v => /^https?:\/\//i.test(v), "Use an http or https website address")]),
  message: z.string().trim().max(2000, "Please keep your message within 2,000 characters"),
  consent: z.literal(true, { errorMap: () => ({ message: "Please agree to be contacted about your application" }) }),
  website: z.string().max(0).default(""),
});

export type PartnerApplication = z.infer<typeof partnerApplicationSchema>;

export function partnerApplicationText(data: PartnerApplication) {
  return `Partner Application\n\nName: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nCompany: ${data.company}\nLocation: ${data.location}\nPartnership: ${data.partnerType}\nInterests: ${data.interests.join(", ")}\nWebsite: ${data.businessWebsite || "Not provided"}\n\nMessage:\n${data.message || "Not provided"}`;
}