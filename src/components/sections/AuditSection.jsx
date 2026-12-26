import { CalendarDays, Mail } from "lucide-react";
import AuditForm from "../site/AuditForm";
import Flag from "../site/Flag";
import Reveal from "../site/Reveal";
import { CALENDLY_URL, EMAIL, PHONES } from "@/lib/contact";

const STEPS = [
  ["Tell us about your business", "It takes about a minute."],
  ["We go through your numbers together", "A free 30-minute call on your leads, follow-up and back office."],
  ["You get a written plan", "What to fix first and what it's worth. Keep it, even if you don't hire us."],
];

// Audit steps, form and contact details in one place. Used on the homepage,
// the audit page and the contact page.
export default function AuditSection({ page = false, contact = false }) {
  const H = page ? "h1" : "h2";
  return (
    <section id="audit" className={`bg-deep ${page ? "pb-20 pt-44 sm:pt-48" : "py-20 sm:py-28"}`}>
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <Reveal>
          <H className="h-section">{contact ? "Talk to us." : "Find out where your deals are leaking."}</H>
          {contact ? (
            <p className="lead mt-4 text-soft">Call, book a time or send a message. A real person replies within one business day.</p>
          ) : (
            <ol className="mt-8 grid gap-6">
              {STEPS.map(([t, d], i) => (
                <li key={t} className="flex gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-brand-orange font-bold" aria-hidden>{i + 1}</span>
                  <span className="text-[20px] font-bold leading-snug">{t}<span className="mt-1 block text-[18px] font-normal text-soft">{d}</span></span>
                </li>
              ))}
            </ol>
          )}
          <div className="mt-9 grid gap-x-8 gap-y-1 border-t border-white/20 pt-5 sm:grid-cols-2">
            {PHONES.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="flex min-h-[48px] items-center gap-3 font-semibold hover:text-brand-amber"><Flag country={p.country} /> {p.label} {p.display}</a>)}
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="flex min-h-[48px] items-center gap-3 font-semibold hover:text-brand-amber"><CalendarDays className="h-5 w-5 text-brand-orange" aria-hidden /> Pick a time</a>
            <a href={`mailto:${EMAIL}`} className="flex min-h-[48px] items-center gap-3 font-semibold hover:text-brand-amber"><Mail className="h-5 w-5 text-brand-orange" aria-hidden /> {EMAIL}</a>
          </div>
        </Reveal>
        <Reveal delay={80}><AuditForm id={contact ? "contact" : "audit"} message={contact} /></Reveal>
      </div>
    </section>
  );
}
