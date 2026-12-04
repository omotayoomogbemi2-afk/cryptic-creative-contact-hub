import { useState } from "react";
import { z } from "zod";
import { CheckCircle2, Instagram, Mail } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { BUDGETS, CONTACT, PROJECT_TYPES } from "@/lib/site-content";
import { Reveal } from "./Reveal";
import { TikTokIcon, WhatsAppIcon } from "./icons";

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  project_type: z.string().min(1, "Choose a project type").max(100),
  budget: z.string().min(1, "Choose a budget range").max(100),
  message: z.string().trim().min(1, "Tell us about your project").max(2000),
});
type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

const field = "w-full rounded-md border border-input bg-transparent px-4 py-3 text-sm placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring";

export function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const raw = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      const errs: Errors = {};
      for (const i of parsed.error.issues) errs[i.path[0] as keyof Errors] ??= i.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus("sending");
    const { error } = await supabase.from("contact_submissions").insert(parsed.data);
    setStatus(error ? "error" : "done");
  }

  const Err = ({ k }: { k: keyof Errors }) => (errors[k] ? <p className="mt-1 text-xs text-destructive">{errors[k]}</p> : null);

  return (
    <section id="contact" className="section-glow-tr"><div className="mx-auto max-w-7xl px-6 py-32 md:px-10">
      <Reveal><p className="mb-6 text-xs font-medium uppercase tracking-[0.3em]"><span className="text-gradient">Contact</span></p></Reveal>
      <Reveal delay={0.1}><h2 className="max-w-4xl font-display text-4xl font-bold leading-tight md:text-7xl">Let's Create Something Unforgettable.</h2></Reveal>
      <div className="mt-16 grid gap-16 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        {status === "done" ? (
          <div className="flex flex-col items-start gap-4 rounded-lg border border-border p-10">
            <CheckCircle2 className="h-10 w-10" />
            <p className="font-display text-2xl font-semibold">Message received.</p>
            <p className="text-muted-foreground">Thanks for reaching out — we'll get back to you soon.</p>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
            <div><label htmlFor="name" className="mb-2 block text-sm">Name</label><input id="name" name="name" className={field} placeholder="Your name" /><Err k="name" /></div>
            <div><label htmlFor="email" className="mb-2 block text-sm">Email</label><input id="email" name="email" type="email" className={field} placeholder="you@brand.com" /><Err k="email" /></div>
            <div><label htmlFor="project_type" className="mb-2 block text-sm">Project type</label>
              <select id="project_type" name="project_type" defaultValue="" className={`${field} bg-background`}><option value="" disabled>Select…</option>{PROJECT_TYPES.map((p) => <option key={p}>{p}</option>)}</select><Err k="project_type" /></div>
            <div><label htmlFor="budget" className="mb-2 block text-sm">Budget range</label>
              <select id="budget" name="budget" defaultValue="" className={`${field} bg-background`}><option value="" disabled>Select…</option>{BUDGETS.map((b) => <option key={b}>{b}</option>)}</select><Err k="budget" /></div>
            <div className="sm:col-span-2"><label htmlFor="message" className="mb-2 block text-sm">Message</label><textarea id="message" name="message" rows={5} className={field} placeholder="Tell us about your brand and idea" /><Err k="message" /></div>
            <div className="sm:col-span-2">
              <button disabled={status === "sending"} className="rounded-full btn-brand px-8 py-3 text-sm font-semibold disabled:opacity-50">
                {status === "sending" ? "Sending…" : "Send Message"}
              </button>
              {status === "error" && <p className="mt-3 text-sm text-destructive">Something went wrong. Please try again or email us directly.</p>}
            </div>
          </form>
        )}
        <div className="flex flex-col gap-8">
          <div><p className="text-xs uppercase tracking-widest"><span className="text-gradient">Email</span></p>
            <a href={`mailto:${CONTACT.email}`} className="mt-2 inline-flex items-center gap-2 break-all text-lg hover:underline"><Mail className="h-4 w-4 shrink-0" />{CONTACT.email}</a></div>
          <a href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 self-start rounded-full bg-whatsapp px-6 py-3 text-sm font-medium text-whatsapp-foreground transition hover:opacity-90">
            <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
          </a>
          <div><p className="text-xs uppercase tracking-widest"><span className="text-gradient">Follow</span></p>
            <div className="mt-3 flex flex-wrap gap-3">
              <a href={CONTACT.tiktokUrl} target="_blank" rel="noopener noreferrer" aria-label="Cryptic AI Studio on TikTok" className="group inline-flex items-center gap-3 hover:underline">
                <span className="social-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border"><TikTokIcon className="h-4 w-4" /></span>@heycryptic on TikTok
              </a>
              <a href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Cryptic AI Studio on Instagram" className="group inline-flex items-center gap-3 hover:underline">
                <span className="social-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border"><Instagram className="h-4 w-4" /></span>@heycryptic on Instagram
              </a>
            </div></div>
        </div>
      </div>
    </div></section>
  );
}
