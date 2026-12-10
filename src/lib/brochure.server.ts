import osmPdf from "@/assets/brochures/on-screen-marking.pdf.asset.json";
import type { GatedBrochure } from "./brochure";

/** Download links stay on the server so they are only revealed after the request form is saved. */
export const brochureFiles: Record<GatedBrochure, { url: string; filename: string }> = {
  "on-screen-marking": { url: osmPdf.url, filename: "IOS-On-Screen-Marking-Brochure.pdf" },
};
