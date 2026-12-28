import { useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { submitForm } from "@/lib/submitForm";
import { useCalc } from "@/lib/calcStore";
import { EMAIL } from "@/lib/contact";

const BUSINESS = ["Real estate wholesaler", "Investor or home buyer", "Brokerage or agent team", "Property management", "Real estate marketing agency", "Other business"];
const CHALLENGE = ["Missed leads or slow replies", "Inconsistent follow-up", "Not enough qualified leads", "High marketing costs", "Disconnected or manual systems", "Hard to scale the team", "Something else"];
const SERVICE = ["Operations", "Growth", "Technology", "More than one", "Not sure yet"];
const EMPTY = { name: "", email: "", company: "", phone: "", business: "", challenge: "", service: "", message: "", botcheck: "" };

function Field({ id, label, error, wide, children }) {
  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label className="label" htmlFor={id}>{label}</label>
      {children}
      {error && <p id={`${id}-error`} className="mt-1.5 text-[16px] font-semibold text-red-700">{error}</p>}
    </div>
  );
}

// The one form on the site: audit requests and general messages.
export default function AuditForm({ id = "audit", message = false }) {
  const [f, setF] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const form = useRef(null);
  const calc = useCalc();
  const set = (k) => (e) => {
    const value = e.target.value;
    setF((s) => ({ ...s, [k]: value }));
    if (errors[k]) setErrors((s) => ({ ...s, [k]: undefined }));
  };

  const check = () => {
    const e = {};
    if (!f.name.trim()) e.name = "Enter your name.";
    if (!/^\S+@\S+\.\S{2,}$/.test(f.email.trim())) e.email = "Enter an email address like name@company.com.";
    if (message) {
      if (!f.message.trim()) e.message = "Tell us how we can help.";
    } else {
      if (!f.company.trim()) e.company = "Enter your company name.";
      if (!f.business) e.business = "Choose the closest match.";
      if (!f.challenge) e.challenge = "Choose your biggest challenge.";
      if (!f.service) e.service = "Choose one, or “Not sure yet”.";
    }
    return e;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (status === "loading") return;
    if (f.botcheck) return setStatus("success"); // hidden field: only bots fill it in
    const e = check();
    setErrors(e);
    const first = Object.keys(EMPTY).find((k) => e[k]);
    if (first) return form.current.elements[first]?.focus();
    setStatus("loading");
    const { name, email, company, phone, business, challenge, service, message: text } = f;
    const fields = message ? { name, email, company, phone, message: text } : { name, email, company, phone, business_type: business, primary_challenge: challenge, service_interest: service, ...(calc ? { calculator: calc } : {}) };
    try {
      await submitForm(`${message ? "Website message" : "Free audit request"}: ${name}`, fields, message ? "contact_form_submitted" : "audit_requested");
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
        <p className="mt-2 text-body-muted">We'll email you within one business day{message ? "." : " to set up your audit."}</p>
      </div>
    );
  }

  const props = (k) => ({ id: `${id}-${k}`, name: k, className: `field ${errors[k] ? "bad" : ""}`, value: f[k], onChange: set(k), "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `${id}-${k}-error` : undefined });
  const select = (k, label, options, wide) => (
    <Field id={`${id}-${k}`} label={label} error={errors[k]} wide={wide}>
      <select {...props(k)} required><option value="">Choose one</option>{options.map((o) => <option key={o}>{o}</option>)}</select>
    </Field>
  );

  return (
    <form ref={form} onSubmit={submit} noValidate className="card p-6 text-body sm:p-8" aria-label={message ? "Send a message" : "Request a free operations audit"}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id={`${id}-name`} label="Name" error={errors.name}><input {...props("name")} required autoComplete="name" /></Field>
        <Field id={`${id}-email`} label="Business email" error={errors.email}><input {...props("email")} type="email" required autoComplete="email" /></Field>
        <Field id={`${id}-company`} label={message ? "Company (optional)" : "Company"} error={errors.company}><input {...props("company")} required={!message} autoComplete="organization" /></Field>
        <Field id={`${id}-phone`} label="Phone (optional)"><input {...props("phone")} type="tel" autoComplete="tel" /></Field>
        {message ? (
          <Field id={`${id}-message`} label="How can we help?" error={errors.message} wide><textarea {...props("message")} rows={4} required /></Field>
        ) : (
          <>
            {select("business", "Type of business", BUSINESS)}
            {select("service", "Service you're interested in", SERVICE)}
            {select("challenge", "Your biggest challenge right now", CHALLENGE, true)}
          </>
        )}
        <input type="text" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden value={f.botcheck} onChange={set("botcheck")} />
      </div>
      {calc && !message && <p className="mt-4 rounded-xl bg-mist-100 px-4 py-3 text-[16px] leading-snug"><span className="font-semibold text-coal-900">From your calculator:</span> {calc}</p>}
      <button type="submit" className="btn btn-primary mt-5 min-h-[58px] w-full text-[18px]" disabled={status === "loading"}>{status === "loading" ? "Sending…" : message ? "Send message" : "Get my free operations audit"}</button>
      {status === "error" && <p role="alert" className="mt-3 font-semibold text-red-700">That didn't go through. Please try again, or email {EMAIL}.</p>}
    </form>
  );
}
