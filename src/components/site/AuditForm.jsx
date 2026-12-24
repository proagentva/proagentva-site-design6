import { useState } from "react";
import { ArrowRight, CheckCircle2, Lock } from "lucide-react";
import { submitForm } from "@/lib/submitForm";

const BUSINESS = ["Wholesaler", "Investor / home buyer", "Agent or brokerage", "Property manager", "Other"];
const HELP = ["Lead follow-up and calling", "Acquisitions operations", "Marketing and ads", "Back office and admin", "Custom tools", "Not sure yet"];

// The free operations audit form. `compact` is the hero version.
export default function AuditForm({ compact = false, id = "audit" }) {
  const [f, setF] = useState({ name: "", email: "", website: "", business: "", help: "", phone: "" });
  const [status, setStatus] = useState("idle");
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    try {
      await submitForm(`Free audit request: ${f.name || f.email}`, f, "audit_requested");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="card p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-green-600" />
        <p className="mt-4 text-[22px] font-bold text-navy-900">Audit request received.</p>
        <p className="mt-2 text-body-muted">We'll email you within one business day to book your audit call.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card p-6 sm:p-8" aria-labelledby={`${id}-title`}>
      <p id={`${id}-title`} className="text-[22px] font-bold text-navy-900">Get your free operations audit</p>
      <p className="mt-1.5 text-[16px] text-body-muted">We'll find where leads, time and money are leaking — and show you how to fix it.</p>
      <div className={`mt-6 grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <div>
          <label className="label" htmlFor={`${id}-name`}>Your name</label>
          <input id={`${id}-name`} className="field" required autoComplete="name" value={f.name} onChange={set("name")} />
        </div>
        <div>
          <label className="label" htmlFor={`${id}-email`}>Work email</label>
          <input id={`${id}-email`} type="email" className="field" required autoComplete="email" value={f.email} onChange={set("email")} />
        </div>
        {!compact && (
          <div>
            <label className="label" htmlFor={`${id}-phone`}>Phone (optional)</label>
            <input id={`${id}-phone`} type="tel" className="field" autoComplete="tel" value={f.phone} onChange={set("phone")} />
          </div>
        )}
        <div>
          <label className="label" htmlFor={`${id}-website`}>Website (optional)</label>
          <input id={`${id}-website`} className="field" placeholder="yourcompany.com" value={f.website} onChange={set("website")} />
        </div>
        <div>
          <label className="label" htmlFor={`${id}-business`}>Your business</label>
          <select id={`${id}-business`} className="field" required value={f.business} onChange={set("business")}>
            <option value="">Choose one</option>
            {BUSINESS.map((b) => <option key={b}>{b}</option>)}
          </select>
        </div>
        <div className={compact ? "" : "sm:col-span-2"}>
          <label className="label" htmlFor={`${id}-help`}>What do you need help with?</label>
          <select id={`${id}-help`} className="field" required value={f.help} onChange={set("help")}>
            <option value="">Choose one</option>
            {HELP.map((b) => <option key={b}>{b}</option>)}
          </select>
        </div>
      </div>
      <button type="submit" className="btn btn-primary mt-6 w-full" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Get my free audit"} <ArrowRight className="h-5 w-5" />
      </button>
      {status === "error" && <p className="mt-3 text-[15px] font-semibold text-red-700">That didn't go through. Please try again or email hello@proagentva.com.</p>}
      <p className="mt-4 flex items-center justify-center gap-2 text-[14px] text-body-muted"><Lock className="h-4 w-4" /> No obligation. Your details stay private.</p>
    </form>
  );
}
