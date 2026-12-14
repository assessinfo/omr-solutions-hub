import React from "react";
import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import type { TemplateEntry } from "./registry";

interface PartnerApplicationEmailProps {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  location?: string;
  partnerType?: string;
  interests?: string[];
  businessWebsite?: string;
  message?: string;
  reference?: string;
}

const fallback = "Not provided";

function PartnerApplicationEmail({
  name,
  email,
  phone,
  company,
  location,
  partnerType,
  interests,
  businessWebsite,
  message,
  reference,
}: PartnerApplicationEmailProps) {
  const details: Array<[string, React.ReactNode]> = [
    ["Name", name || fallback],
    ["Email", email || fallback],
    ["Phone", phone || fallback],
    ["Company", company || fallback],
    ["Location", location || fallback],
    ["Partnership", partnerType || fallback],
    ["Interests", interests?.length ? interests.join(", ") : fallback],
    [
      "Website",
      businessWebsite ? <Link href={businessWebsite} style={link}>{businessWebsite}</Link> : fallback,
    ],
  ];

  return (
    <Html lang="en" dir="ltr">
      <Head />
      <Preview>New partner application from {company || name || "the OMR Solutions website"}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Text style={brand}>OMR Solutions</Text>
          <Heading style={heading}>Partner Application</Heading>
          <Text style={intro}>A new reseller or partner application has been submitted through the website.</Text>
          {reference ? <Text style={referenceText}>Reference: {reference}</Text> : null}
          <Section style={detailsBox}>
            {details.map(([label, value]) => (
              <Section key={label} style={detailRow}>
                <Text style={detailLabel}>{label}</Text>
                <Text style={detailValue}>{value}</Text>
              </Section>
            ))}
          </Section>
          <Hr style={divider} />
          <Heading as="h2" style={messageHeading}>Message</Heading>
          <Text style={messageText}>{message || fallback}</Text>
          <Text style={footer}>Submitted through the OMR Solutions reseller and partner page.</Text>
        </Container>
      </Body>
    </Html>
  );
}

export const template = {
  component: PartnerApplicationEmail,
  subject: "Partner Application",
  displayName: "Partner Application",
  to: "sales@omr.co.in",
  previewData: {
    name: "Asha Rao",
    email: "asha@example.com",
    phone: "+91 98765 43210",
    company: "Example Technologies",
    location: "New Delhi, India",
    partnerType: "Reseller",
    interests: ["OMR scanners", "OMR software"],
    businessWebsite: "https://example.com",
    message: "Interested in reselling OMR scanners to education customers.",
    reference: "A1B2C3D4",
  },
} satisfies TemplateEntry;

const main = { backgroundColor: "#ffffff", fontFamily: "Manrope, Arial, sans-serif", color: "#292d3d" };
const container = { maxWidth: "600px", margin: "0 auto", padding: "28px 24px" };
const brand = { color: "#d95f18", fontSize: "14px", fontWeight: "700", letterSpacing: "0.08em", textTransform: "uppercase" as const, margin: "0 0 20px" };
const heading = { color: "#292d3d", fontFamily: "Sora, Arial, sans-serif", fontSize: "28px", lineHeight: "36px", margin: "0 0 12px" };
const intro = { fontSize: "15px", lineHeight: "24px", margin: "0 0 12px" };
const referenceText = { color: "#6d7180", fontSize: "13px", lineHeight: "20px", margin: "0 0 20px" };
const detailsBox = { backgroundColor: "#fff7f1", border: "1px solid #f4ded0", borderRadius: "10px", padding: "8px 18px" };
const detailRow = { borderBottom: "1px solid #f4ded0", padding: "10px 0" };
const detailLabel = { color: "#6d7180", fontSize: "12px", fontWeight: "700", lineHeight: "18px", margin: "0", textTransform: "uppercase" as const };
const detailValue = { color: "#292d3d", fontSize: "15px", lineHeight: "22px", margin: "2px 0 0", overflowWrap: "break-word" as const };
const link = { color: "#d95f18" };
const divider = { borderColor: "#e8e9ed", margin: "24px 0" };
const messageHeading = { color: "#292d3d", fontFamily: "Sora, Arial, sans-serif", fontSize: "18px", lineHeight: "26px", margin: "0 0 8px" };
const messageText = { fontSize: "15px", lineHeight: "24px", whiteSpace: "pre-wrap" as const, margin: "0" };
const footer = { color: "#6d7180", fontSize: "12px", lineHeight: "20px", margin: "28px 0 0" };
