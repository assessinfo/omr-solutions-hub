import { describe, expect, it } from "vitest";
import { partnerApplicationSchema, partnerApplicationText, partnerNotificationSubject } from "@/lib/partner";
import { TEMPLATES } from "@/lib/email-templates/registry";

const valid = { name: "Asha Rao", email: "asha@example.com", phone: "+91 98765 43210", company: "Example Technologies", location: "New Delhi, India", partnerType: "Reseller", interests: ["OMR scanners"], businessWebsite: "", message: "Interested in reselling scanners", consent: true, website: "" };
describe("partner applications", () => {
  it("accepts a complete reseller application", () => { expect(partnerApplicationSchema.safeParse(valid).success).toBe(true); });
  it.each(["name", "email", "phone", "company", "location"])("requires %s", key => { expect(partnerApplicationSchema.safeParse({ ...valid, [key]: "" }).success).toBe(false); });
  it("requires a partnership interest and permission to contact", () => { expect(partnerApplicationSchema.safeParse({ ...valid, interests: [] }).success).toBe(false); expect(partnerApplicationSchema.safeParse({ ...valid, consent: false }).success).toBe(false); });
  it("rejects unsafe website schemes and bot submissions", () => { expect(partnerApplicationSchema.safeParse({ ...valid, businessWebsite: "javascript:alert(1)" }).success).toBe(false); expect(partnerApplicationSchema.safeParse({ ...valid, website: "bot" }).success).toBe(false); });
  it("emails applications with the requested subject and applicant details", () => { const data = partnerApplicationSchema.parse(valid); expect(partnerNotificationSubject).toBe("Partner Application"); expect(partnerApplicationText(data)).toContain("Company: Example Technologies"); expect(partnerApplicationText(data)).toContain("Interests: OMR scanners"); });
  it("sends the partner notification to the fixed sales address", () => {
    const template = TEMPLATES["partner-application"];
    expect(template?.to).toBe("sales@omr.co.in");
    expect(template?.subject).toBe("Partner Application");
  });
});