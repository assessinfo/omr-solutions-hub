import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Download, FileText, Loader2 } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { brochureRequestSchema, type GatedBrochure } from "@/lib/brochure";
import { requestBrochure } from "@/lib/brochure.functions";

const empty = { name: "", email: "", phone: "", organisation: "", website: "" };
type Field = keyof typeof empty;

/** A button that asks for the visitor's details, then hands over the brochure download. */
export function BrochureDownloadButton({ brochure, title, children, ...props }: ButtonProps & { brochure: GatedBrochure; title: string }) {
  const send = useServerFn(requestBrochure);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Field | "form", string>>>({});
  const [sending, setSending] = useState(false);
  const [file, setFile] = useState<{ url: string; filename: string } | null>(null);

  const field = (name: Field) => ({
    name,
    value: form[name],
    "aria-invalid": Boolean(errors[name]),
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm({ ...form, [name]: e.target.value });
      if (errors[name]) setErrors({ ...errors, [name]: undefined });
    },
  });
  const err = (name: Field) => errors[name] && <p className="mt-1 text-xs text-destructive">{errors[name]}</p>;

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const parsed = brochureRequestSchema.safeParse({
      ...form,
      organisation: form.organisation || undefined,
      brochure,
      pagePath: window.location.pathname,
    });
    if (!parsed.success) {
      const next: typeof errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as Field;
        if (key in empty && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setSending(true);
    try {
      const res = await send({ data: parsed.data });
      if (res.ok) setFile({ url: res.url, filename: res.filename });
      else setErrors({ form: res.error });
    } catch {
      setErrors({ form: "Something went wrong. Please try again." });
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <Button type="button" {...props} onClick={() => setOpen(true)}>
        {children ?? <><Download /> Download brochure</>}
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[92vh] w-[calc(100%-1.5rem)] max-w-md overflow-y-auto rounded-3xl sm:rounded-3xl">
          {file ? (
            <div className="py-2 text-center">
              <CheckCircle2 className="mx-auto size-12 text-primary" />
              <DialogHeader className="mt-3 sm:text-center">
                <DialogTitle className="text-2xl">Your brochure is ready</DialogTitle>
                <DialogDescription>Thank you. Use the button below to save the {title} (PDF).</DialogDescription>
              </DialogHeader>
              <Button asChild size="lg" className="mt-6 w-full">
                <a href={file.url} download={file.filename} target="_blank" rel="noopener">
                  <Download /> Download brochure (PDF)
                </a>
              </Button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <DialogHeader>
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><FileText className="size-5" /></span>
                <DialogTitle className="text-2xl">Get the brochure</DialogTitle>
                <DialogDescription>Tell us where to reach you and the {title} download opens straight away.</DialogDescription>
              </DialogHeader>
              <div className="mt-5 grid gap-4">
                <div>
                  <Label htmlFor="br-name">Full name</Label>
                  <Input id="br-name" autoComplete="name" placeholder="Your name" className="mt-1.5" {...field("name")} />
                  {err("name")}
                </div>
                <div>
                  <Label htmlFor="br-email">Email</Label>
                  <Input id="br-email" type="email" autoComplete="email" placeholder="you@university.ac.in" className="mt-1.5" {...field("email")} />
                  {err("email")}
                </div>
                <div>
                  <Label htmlFor="br-phone">Phone</Label>
                  <Input id="br-phone" type="tel" autoComplete="tel" placeholder="+91 98765 43210" className="mt-1.5" {...field("phone")} />
                  {err("phone")}
                </div>
                <div>
                  <Label htmlFor="br-org">Organisation <span className="font-normal text-muted-foreground">(optional)</span></Label>
                  <Input id="br-org" autoComplete="organization" placeholder="University, board or company" className="mt-1.5" {...field("organisation")} />
                  {err("organisation")}
                </div>
                <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
                {errors.form && <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{errors.form}</p>}
                <Button type="submit" size="lg" className="w-full" disabled={sending}>
                  {sending ? <><Loader2 className="animate-spin" /> Sending…</> : <><Download /> Get the brochure</>}
                </Button>
                <p className="text-center text-xs text-muted-foreground">We use these details only to follow up on your enquiry. See our privacy policy.</p>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
