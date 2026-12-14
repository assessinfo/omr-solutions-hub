import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Handshake, Loader2, Mail } from "lucide-react";
import { PageHero, seo } from "@/components/site/Blocks";
import { BookDemoButton } from "@/components/site/DemoBooking";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { partnerApplicationSchema, partnerInterests, partnerTypes } from "@/lib/partner";
import { submitPartnerApplication } from "@/lib/partner.functions";

export const Route = createFileRoute("/partners")({
  staticData: { sitemap: true },
  head: () => seo("Reseller & Partner Applications | OMR Solutions", "Apply to become an OMR Solutions reseller or partner for OMR scanners, software, printing, online examinations and document digitisation.", "/partners"),
  component: Partners,
});

const empty = { name: "", email: "", phone: "", company: "", location: "", businessWebsite: "", message: "", website: "" };

function Partners() {
  const submit = useServerFn(submitPartnerApplication);
  const [form, setForm] = useState(empty);
  const [partnerType, setPartnerType] = useState<(typeof partnerTypes)[number]>("Reseller");
  const [interests, setInterests] = useState<string[]>([]);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [reference, setReference] = useState("");

  function clearError(key: string) { setErrors(old => { const next = { ...old }; delete next[key]; delete next["form"]; return next; }); }
  function field(key: keyof typeof empty) {
    return { value: form[key], onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setForm(old => ({ ...old, [key]: e.target.value })); clearError(key); }, "aria-invalid": Boolean(errors[key]), "aria-describedby": errors[key] ? `partner-error-${key}` : undefined };
  }
  const error = (key: string) => errors[key] && <p id={`partner-error-${key}`} className="mt-1 text-sm text-destructive">{errors[key]}</p>;

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (sending) return;
    const parsed = partnerApplicationSchema.safeParse({ ...form, partnerType, interests, consent });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) { const key = String(issue.path[0]); next[key] ??= issue.message; }
      setErrors(next); return;
    }
    setSending(true); setErrors({});
    try {
      const result = await submit({ data: parsed.data });
      if (result.ok) setReference(result.reference);
      else setErrors({ form: result.error });
    } catch { setErrors({ form: "We couldn't submit your application. Please try again." }); }
    finally { setSending(false); }
  }

  return <>
    <PageHero eyebrow="Work with OMR Solutions" title="Resellers & Partners" intro="Bring OMR, examination and digitisation solutions to your customers. Tell us about your business and the partnership you have in mind.">
      <BookDemoButton variant="outline" size="lg" />
    </PageHero>
    <section className="container-x grid gap-12 py-14 lg:grid-cols-[0.8fr_1.2fr]">
      <aside>
        <Handshake className="size-10 text-primary" />
        <h2 className="mt-5 text-3xl font-bold">Let’s build a partnership</h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">Whether you sell technology, implement software or connect organisations with specialist services, we would like to hear from you.</p>
        <div className="mt-8 space-y-6 border-t pt-7">
          <div><h3 className="font-semibold">Resellers</h3><p className="mt-2 text-muted-foreground">Introduce OMR scanners, software and printing solutions to your customer base.</p></div>
          <div><h3 className="font-semibold">Solution & service partners</h3><p className="mt-2 text-muted-foreground">Explore opportunities in digital examinations, document management, assessments and digitisation.</p></div>
          <div><h3 className="font-semibold">Referral partners</h3><p className="mt-2 text-muted-foreground">Connect us with organisations looking for OMR and document solutions.</p></div>
        </div>
        <a href="mailto:sales@omr.co.in" className="mt-8 inline-flex items-center gap-2 font-semibold text-primary"><Mail className="size-4" />sales@omr.co.in</a>
      </aside>
      <div className="min-w-0 border-t pt-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
        {reference ? <div role="status" className="py-10">
          <CheckCircle2 className="size-12 text-primary" />
          <h2 className="mt-5 text-3xl font-bold">Application received</h2>
          <p className="mt-4 text-muted-foreground">Thank you for your interest in partnering with OMR Solutions. Your details have been saved for our team to review.</p>
          <p className="mt-4 text-sm text-muted-foreground">Reference: {reference}</p>
          <Button asChild variant="outline" className="mt-6"><Link to="/products">Explore our products <ArrowRight /></Link></Button>
        </div> : <form onSubmit={onSubmit} noValidate>
          <h2 className="text-2xl font-bold">Partner application</h2>
          <p className="mt-2 text-sm text-muted-foreground">Fields marked * are required.</p>
          <fieldset disabled={sending} className="mt-7 grid gap-5 sm:grid-cols-2">
            {([
              ["name", "Full name", "text", "name", 100], ["company", "Company / organisation", "text", "organization", 150],
              ["email", "Email address", "email", "email", 255], ["phone", "Phone number", "tel", "tel", 20],
              ["location", "City & country", "text", "off", 150],
            ] as const).map(([key, label, type, autoComplete, maxLength]) => <div key={key}>
              <Label htmlFor={`partner-${key}`}>{label} *</Label><Input id={`partner-${key}`} name={key} type={type} autoComplete={autoComplete} maxLength={maxLength} required className="mt-2" {...field(key)} />{error(key)}
            </div>)}
            <div><Label htmlFor="partner-type">Partnership type *</Label><select id="partner-type" value={partnerType} onChange={e => { const match = partnerTypes.find(t => t === e.target.value); if (match) setPartnerType(match); }} className="mt-2 h-10 w-full rounded-md border border-input bg-background px-3 text-sm">{partnerTypes.map(t => <option key={t}>{t}</option>)}</select></div>
            <div className="sm:col-span-2"><Label htmlFor="partner-businessWebsite">Business website (optional)</Label><Input id="partner-businessWebsite" type="url" placeholder="https://" maxLength={300} className="mt-2" {...field("businessWebsite")} />{error("businessWebsite")}</div>
            <fieldset className="sm:col-span-2"><legend className="text-sm font-medium">Areas of interest *</legend><div className="mt-3 grid gap-3 sm:grid-cols-2">{partnerInterests.map(interest => <label key={interest} className="flex items-start gap-2.5 text-sm"><input type="checkbox" checked={interests.includes(interest)} onChange={e => { setInterests(old => e.target.checked ? [...old, interest] : old.filter(v => v !== interest)); clearError("interests"); }} className="mt-0.5 size-4 accent-primary" />{interest}</label>)}</div>{error("interests")}</fieldset>
            <div className="sm:col-span-2"><Label htmlFor="partner-message">Tell us about your business (optional)</Label><Textarea id="partner-message" maxLength={2000} rows={4} placeholder="Your customers, experience and the opportunities you would like to explore" className="mt-2" {...field("message")} />{error("message")}</div>
            <input aria-hidden="true" tabIndex={-1} autoComplete="off" className="hidden" name="website" {...field("website")} />
            <div className="sm:col-span-2"><label className="flex items-start gap-2.5 text-sm text-muted-foreground"><input type="checkbox" checked={consent} onChange={e => { setConsent(e.target.checked); clearError("consent"); }} className="mt-0.5 size-4 shrink-0 accent-primary" /><span>I agree that OMR Solutions may contact me about this application, in accordance with the <Link to="/privacy-policy" className="text-primary underline">Privacy Policy</Link>. *</span></label>{error("consent")}</div>
            {errors["form"] && <p role="alert" className="text-sm text-destructive sm:col-span-2">{errors["form"]}</p>}
            <Button type="submit" size="lg" className="sm:col-span-2" disabled={sending}>{sending ? <><Loader2 className="animate-spin" />Submitting…</> : <>Submit application <ArrowRight /></>}</Button>
          </fieldset>
        </form>}
      </div>
    </section>
  </>;
}