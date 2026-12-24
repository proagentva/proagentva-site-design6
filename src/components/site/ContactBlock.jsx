import { useState } from "react";
import { ArrowRight, CalendarDays, CheckCircle2, Mail } from "lucide-react";
import Flag from "./Flag";
import Reveal from "./Reveal";
import { PHONES, EMAIL, CALENDLY_URL } from "@/lib/contact";
import { submitForm } from "@/lib/submitForm";

// Every way to reach us, plus a short message form.
export default function ContactBlock() {
  const [f, setF] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState("idle");
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const submit = async (e) => {
    e.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    try {
      await submitForm(`New message: ${f.name}`, f);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="bg-deep relative overflow-hidden py-24">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <h2 className="h-section">Talk to a real person.</h2>
          <p className="lead mt-5 text-soft">Book a call, ring us, or send a message. We reply within one business day.</p>
          <div className="mt-8 grid gap-3">
            <a href={CALENDLY_URL} className="btn btn-primary justify-between rounded-2xl px-6">
              <span className="inline-flex items-center gap-3"><CalendarDays className="h-5 w-5" /> Book a call</span>
              <span className="text-[15px] font-normal opacity-90">30 minutes</span>
            </a>
            {PHONES.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`} className="glass flex min-h-[56px] items-center justify-between rounded-2xl px-6 font-semibold hover:bg-white/10">
                <span className="inline-flex items-center gap-3"><Flag country={p.country} /> {p.label}</span>
                <span className="text-soft">{p.display}</span>
              </a>
            ))}
            <a href={`mailto:${EMAIL}`} className="glass flex min-h-[56px] items-center justify-between rounded-2xl px-6 font-semibold hover:bg-white/10">
              <span className="inline-flex items-center gap-3"><Mail className="h-5 w-5" /> Email</span>
              <span className="text-soft">{EMAIL}</span>
            </a>
          </div>
        </Reveal>
        <Reveal delay={100}>
          {status === "success" ? (
            <div className="card p-10 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-green-600" />
              <p className="mt-4 text-[22px] font-bold text-navy-900">Message received.</p>
              <p className="mt-2 text-body-muted">We'll be in touch within one business day.</p>
            </div>
          ) : (
            <form onSubmit={submit} className="card grid gap-4 p-6 sm:grid-cols-2 sm:p-8">
              <p className="text-[22px] font-bold text-navy-900 sm:col-span-2">Send us a message</p>
              <div><label className="label" htmlFor="c-name">Name</label><input id="c-name" className="field" required autoComplete="name" value={f.name} onChange={set("name")} /></div>
              <div><label className="label" htmlFor="c-email">Email</label><input id="c-email" type="email" className="field" required autoComplete="email" value={f.email} onChange={set("email")} /></div>
              <div className="sm:col-span-2"><label className="label" htmlFor="c-phone">Phone (optional)</label><input id="c-phone" type="tel" className="field" autoComplete="tel" value={f.phone} onChange={set("phone")} /></div>
              <div className="sm:col-span-2"><label className="label" htmlFor="c-msg">How can we help?</label><textarea id="c-msg" rows={4} className="field" required value={f.message} onChange={set("message")} /></div>
              <button className="btn btn-primary sm:col-span-2" disabled={status === "loading"}>{status === "loading" ? "Sending…" : "Send message"} <ArrowRight className="h-5 w-5" /></button>
              {status === "error" && <p className="text-[15px] font-semibold text-red-700 sm:col-span-2">That didn't go through. Please try again or email {EMAIL}.</p>}
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
