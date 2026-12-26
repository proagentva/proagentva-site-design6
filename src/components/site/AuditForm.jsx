import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { submitForm } from "@/lib/submitForm";
import { useCalc } from "@/lib/calcStore";
import { EMAIL } from "@/lib/contact";

const BUSINESS = ["Wholesaler", "Investor or home buyer", "Agent or brokerage", "Property manager", "Other"];
const HELP = ["Lead follow-up and calling", "Marketing and ads", "Back office and admin", "Custom apps", "Several of these", "Not sure yet"];

// The one form on the site: audit requests and general messages.
export default function AuditForm({ id = "audit", message = false }) {
  const [f, setF] = useState({ name: "", email: "", phone: "", business: "", help: "", message: "", botcheck: "" });
  const [status, setStatus] = useState("idle");
  const calc = useCalc();
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (status === "loading") return;
    if (f.botcheck) return setStatus("success"); // hidden field: only bots fill it in
    setStatus("loading");
    const { name, email, phone, business, help, message: text } = f;
    const fields = { name, email, phone, business, ...(message ? { message: text } : { help }), ...(calc ? { calculator: calc } : {}) };
    try {
      await submitForm(`${message ? "Website message" : "Free audit request"}: ${f.name}`, fields, message ? "contact_form_submitted" : "audit_requested");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="card p-8 text-center" role="status">
        <CheckCircle2 className="mx-auto h-14 w-14 text-green-700" aria-hidden />
        <p className="mt-4 text-[26px] font-bold text-coal-900">Thanks, we got it.</p>
        <p className="mt-2 text-body-muted">We'll email you within one business day.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card p-6 text-body sm:p-8" aria-label={message ? "Send a message" : "Request a free audit"}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="label" htmlFor={`${id}-name`}>Name</label><input id={`${id}-name`} name="name" className="field" required autoComplete="name" value={f.name} onChange={set("name")} /></div>
        <div><label className="label" htmlFor={`${id}-email`}>Email</label><input id={`${id}-email`} name="email" type="email" className="field" required autoComplete="email" value={f.email} onChange={set("email")} /></div>
        <div><label className="label" htmlFor={`${id}-phone`}>Phone (optional)</label><input id={`${id}-phone`} name="phone" type="tel" className="field" autoComplete="tel" value={f.phone} onChange={set("phone")} /></div>
        <div><label className="label" htmlFor={`${id}-business`}>Your business</label><select id={`${id}-business`} name="business" className="field" required value={f.business} onChange={set("business")}><option value="">Choose one</option>{BUSINESS.map((b) => <option key={b}>{b}</option>)}</select></div>
        {message ? (
          <div className="sm:col-span-2"><label className="label" htmlFor={`${id}-message`}>How can we help?</label><textarea id={`${id}-message`} name="message" rows={4} className="field" required value={f.message} onChange={set("message")} /></div>
        ) : (
          <div className="sm:col-span-2"><label className="label" htmlFor={`${id}-help`}>What do you need fixed first?</label><select id={`${id}-help`} name="help" className="field" required value={f.help} onChange={set("help")}><option value="">Choose one</option>{HELP.map((b) => <option key={b}>{b}</option>)}</select></div>
        )}
        <input type="text" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden value={f.botcheck} onChange={set("botcheck")} />
      </div>
      {calc && <p className="mt-4 rounded-xl bg-mist-100 px-4 py-3 text-[16px]">We'll include your calculator numbers.</p>}
      <button type="submit" className="btn btn-primary mt-5 min-h-[58px] w-full text-[19px]" disabled={status === "loading"}>{status === "loading" ? "Sending…" : message ? "Send message" : "Get my free audit"}</button>
      {status === "error" && <p role="alert" className="mt-3 font-semibold text-red-700">That didn't go through. Please try again, or email {EMAIL}.</p>}
    </form>
  );
}
