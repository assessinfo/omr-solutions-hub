import { createServerFn } from "@tanstack/react-start";
import { brochureRequestSchema } from "./brochure";
import { brochureFiles } from "./brochure.server";

type Result = { ok: true; url: string; filename: string } | { ok: false; error: string };

export const requestBrochure = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => brochureRequestSchema.parse(input))
  .handler(async ({ data }): Promise<Result> => {
    // Bots fill the hidden field; give them nothing.
    if (data.website) return { ok: false, error: "Something went wrong. Please try again." };
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { error } = await supabaseAdmin.from("brochure_requests").insert({
        brochure: data.brochure,
        name: data.name,
        email: data.email.toLowerCase(),
        phone: data.phone,
        organisation: data.organisation || null,
        page_path: data.pagePath ?? null,
      });
      if (error) throw new Error(error.message);
    } catch (e) {
      console.error("brochure request failed", e instanceof Error ? e.message : e);
      return { ok: false, error: "We could not save your details right now. Please try again shortly or message us on WhatsApp." };
    }
    return { ok: true, ...brochureFiles[data.brochure] };
  });
