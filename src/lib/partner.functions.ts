import { createServerFn } from "@tanstack/react-start";
import { partnerApplicationSchema } from "./partner";

type Result = { ok: true; reference: string } | { ok: false; error: string };

export const submitPartnerApplication = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => partnerApplicationSchema.parse(input))
  .handler(async ({ data }): Promise<Result> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
    const email = data.email.toLowerCase();
    const { count, error: countError } = await supabaseAdmin.from("partner_applications")
      .select("id", { count: "exact", head: true }).eq("email", email).gte("created_at", since);
    if (countError) return { ok: false, error: "We couldn't save your application. Please try again shortly." };
    if ((count ?? 0) >= 3) return { ok: false, error: "You've submitted recently. Please wait ten minutes before trying again." };
    const id = crypto.randomUUID();
    const { error } = await supabaseAdmin.from("partner_applications").insert({
      id, name: data.name, email, phone: data.phone, company: data.company,
      location: data.location, partner_type: data.partnerType, interests: data.interests,
      business_website: data.businessWebsite || null, message: data.message || null,
    });
    if (error) return { ok: false, error: "We couldn't save your application. Please try again shortly." };
    // Keep every application, while bounding notification volume on this public form.
    const { count: recent, error: recentError } = await supabaseAdmin.from("partner_applications")
      .select("id", { count: "exact", head: true }).gte("created_at", since);
    if (!recentError && (recent ?? 0) <= 10) {
      try {
        const { sendTemplateEmail } = await import("./email-templates/send-email");
        await sendTemplateEmail("partner-application", "sales@omr.co.in", {
          templateData: { ...data, email, reference: id.slice(0, 8).toUpperCase() },
          idempotencyKey: `partner-application-${id}`,
          replyTo: email,
        });
      } catch (notificationError) {
        // The saved application remains valid when notification delivery is unavailable.
        console.error("Partner application notification failed", notificationError);
      }
    }
    return { ok: true, reference: id.slice(0, 8).toUpperCase() };
  });