import { describe, expect, it } from "vitest";
import { brochureRequestSchema } from "@/lib/brochure";

const valid = { brochure: "on-screen-marking", name: "Asha Rao", email: "asha@university.ac.in", phone: "+91 98765 43210" };

describe("brochure download needs the contact form", () => {
  it("accepts a complete request", () => {
    expect(brochureRequestSchema.safeParse(valid).success).toBe(true);
  });
  it.each(["name", "email", "phone"] as const)("rejects a request without %s", (key) => {
    expect(brochureRequestSchema.safeParse({ ...valid, [key]: "" }).success).toBe(false);
  });
  it("rejects an unknown brochure and a filled bot field", () => {
    expect(brochureRequestSchema.safeParse({ ...valid, brochure: "other" }).success).toBe(false);
    expect(brochureRequestSchema.safeParse({ ...valid, website: "spam" }).success).toBe(false);
  });
});
