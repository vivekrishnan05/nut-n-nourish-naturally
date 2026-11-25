import { useState, type FormEvent } from "react";
import { Phone, MessageCircle, Mail, MapPin, Instagram, CheckCircle2, Loader2, Navigation } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { business, enquiryTypes, waBusiness, waGeneral } from "@/content/site";
import { enquirySchema } from "@/lib/enquiry";
import { btn, ExtLink } from "./Buttons";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

type Key = "name" | "phone" | "email" | "enquiry_type" | "message";
type Errors = { [K in Key]?: string | undefined };
const field = "mt-2 w-full rounded-md border border-input bg-card px-4 py-3.5 text-base text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30";

export function ContactSection({ defaultType }: { defaultType?: string | undefined }) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const initialType = enquiryTypes.find((t) => t === defaultType) ?? "";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const parsed = enquirySchema.safeParse(data);
    if (!parsed.success) {
      const errs: Errors = {};
      for (const issue of parsed.error.issues) errs[String(issue.path[0]) as Key] ??= issue.message;
      setErrors(errs);
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`);
      first?.focus();
      return;
    }
    setErrors({});
    setStatus("sending");
    const { error } = await supabase.from("enquiries").insert(parsed.data);
    if (error) { setStatus("error"); return; }
    form.reset();
    setStatus("done");
  }

  const contacts = [
    { icon: Phone, label: "Call", value: business.phoneDisplay, href: business.phoneHref },
    { icon: MessageCircle, label: "WhatsApp", value: business.phoneDisplay, href: waGeneral, ext: true },
    { icon: Mail, label: "Email", value: business.email, href: `mailto:${business.email}` },
    { icon: MapPin, label: "Visit the store", value: business.address, href: business.maps, ext: true },
    { icon: Instagram, label: "Instagram", value: "Follow Nut-N-Nuts", href: business.instagram, ext: true },
  ];

  return (
    <section id="contact" className="scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow flex items-center gap-3 text-gold"><span className="h-px w-8 bg-gold" />Contact &amp; visit</p>
          <h2 className="mt-5 text-4xl font-semibold leading-tight text-primary sm:text-5xl">We'd love to hear from you.</h2>
          <p className="mt-5 max-w-md text-muted-foreground">For availability, pricing, bulk orders or partnerships — reach us directly, visit the store, or send an enquiry.</p>
        </Reveal>
        <div id="location" className="mt-12 grid scroll-mt-24 overflow-hidden rounded-md border border-border bg-card lg:grid-cols-12">
          <Reveal className="p-6 sm:p-8 lg:col-span-5 lg:p-10">
            <ul className="divide-y divide-border">
              {contacts.map(({ icon: Icon, label, value, href, ext }) => {
                const inner = (
                  <>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground"><Icon className="h-4 w-4" /></span>
                    <span className="min-w-0"><span className="eyebrow block text-muted-foreground">{label}</span><span className="mt-1 block break-words font-medium text-foreground">{value}</span></span>
                  </>
                );
                return (
                  <li key={label}>
                    {ext ? <ExtLink href={href} className="group flex items-center gap-4 py-4">{inner}</ExtLink> : <a href={href} className="group flex items-center gap-4 py-4">{inner}</a>}
                  </li>
                );
              })}
            </ul>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <ExtLink href={business.maps} className={btn.primary}><Navigation className="h-4 w-4" />Get Directions</ExtLink>
              <ExtLink href={waBusiness} className={btn.outline}><MessageCircle className="h-4 w-4" />Bulk &amp; business</ExtLink>
            </div>
          </Reveal>
          <div className="relative min-h-[320px] border-t border-border sm:min-h-[380px] lg:col-span-7 lg:min-h-full lg:border-l lg:border-t-0">
            <iframe title="Interactive Google Map showing the Nut-N-Nuts store in Ambalamukku, Thazhava, Kollam" src={business.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="absolute inset-0 h-full w-full border-0" />
          </div>
        </div>

        <div className="mt-12">
        <Reveal delay={120}>
          <div className="rounded-md border border-border bg-ivory p-6 sm:p-10">
            {status === "done" ? (
              <div className="flex flex-col items-center py-16 text-center" role="status">
                <CheckCircle2 className="h-12 w-12 text-gold" />
                <h3 className="mt-5 font-display text-3xl font-semibold text-primary">Thank you.</h3>
                <p className="mt-3 max-w-sm text-muted-foreground">Your enquiry has been received. For a faster reply, you can also message us on WhatsApp.</p>
                <button type="button" onClick={() => setStatus("idle")} className={cn(btn.outline, "mt-8")}>Send another enquiry</button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
                <h3 className="font-display text-2xl font-semibold text-primary sm:col-span-2">Send an enquiry</h3>
                <Field label="Name" name="name" error={errors.name}><input id="name" name="name" autoComplete="name" maxLength={100} className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} /></Field>
                <Field label="Phone" name="phone" error={errors.phone}><input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" maxLength={20} className={field} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-err" : undefined} /></Field>
                <Field label="Email" name="email" error={errors.email}><input id="email" name="email" type="email" autoComplete="email" maxLength={255} className={field} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} /></Field>
                <Field label="Enquiry type" name="enquiry_type" error={errors.enquiry_type}>
                  <select id="enquiry_type" name="enquiry_type" defaultValue={initialType} key={initialType} className={field} aria-invalid={!!errors.enquiry_type} aria-describedby={errors.enquiry_type ? "enquiry_type-err" : undefined}>
                    <option value="" disabled>Select…</option>
                    {enquiryTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </Field>
                <Field label="Message" name="message" error={errors.message} className="sm:col-span-2"><textarea id="message" name="message" rows={5} maxLength={2000} className={field} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} /></Field>
                {status === "error" && <p className="text-sm text-destructive sm:col-span-2" role="alert">Something went wrong sending your enquiry. Please try again or contact us on WhatsApp.</p>}
                <div className="sm:col-span-2">
                  <button type="submit" disabled={status === "sending"} className={cn(btn.primary, "w-full sm:w-auto disabled:opacity-60")}>
                    {status === "sending" ? <><Loader2 className="h-4 w-4 animate-spin" />Sending…</> : "Send Enquiry"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, error, className, children }: { label: string; name: string; error?: string | undefined; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="text-sm font-medium text-foreground">{label}<span className="text-gold" aria-hidden="true"> *</span></label>
      {children}
      {error && <p id={`${name}-err`} className="mt-1.5 text-sm text-destructive">{error}</p>}
    </div>
  );
}
