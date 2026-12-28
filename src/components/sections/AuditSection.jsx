import { CalendarDays, Check, Mail } from "lucide-react";
import AuditForm from "../site/AuditForm";
import Flag from "../site/Flag";
import Reveal from "../site/Reveal";
import { CALENDLY_URL, EMAIL, PHONES } from "@/lib/contact";

const COVERS = [
  "How your operation runs today",
  "Where work slows down or gets stuck",
  "How leads are answered and followed up",
  "Marketing and automation opportunities",
  "What to fix first, and why",
  "Which managed services would help, if any",
];

// What the audit covers, form and contact details in one place. Used on the homepage,
// the audit page and the contact page.
export default function AuditSection({ page = false, contact = false }) {
  const H = page ? "h1" : "h2";
  const Sub = page ? "h2" : "h3";
  return (
    <section id="audit" className={`bg-deep ${page ? "pb-20 pt-40 sm:pt-48" : "section"}`}>
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <Reveal>
          <H className="h-section">{contact ? "Talk to us." : (page ? "Your free operations audit." : "Find out where your deals are slipping away.")}</H>
          {contact ? (
            <p className="lead mt-4 text-soft">Call, book a time or send a message. A real person replies within one business day.</p>
          ) : (
            <>
              <p className="lead mt-4 text-soft">A free 30-minute call about your business. You'll leave with clear next steps, whether or not you hire us.</p>
              <Sub className="mt-8 text-[21px]">What we'll go through</Sub>
              <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {COVERS.map((x) => <li key={x} className="flex gap-3 leading-snug"><Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" aria-hidden />{x}</li>)}
              </ul>
            </>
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
