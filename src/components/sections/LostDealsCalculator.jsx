import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import LeadHouses from "./LeadHouses";
import Reveal from "../site/Reveal";
import { setCalc } from "@/lib/calcStore";
import { trackEvent } from "@/lib/analytics";

const START = { leads: 80, missed: 30, close: 4, fee: 10000 };
const FIELDS = [
  { k: "leads", label: "Seller leads a month", min: 10, max: 200, step: 10, fmt: (v) => v },
  { k: "missed", label: "Leads you never reach or follow up", min: 5, max: 50, step: 5, fmt: (v) => `${v}%` },
  { k: "close", label: "Reached leads you close", min: 1, max: 8, step: 1, fmt: (v) => `${v}%` },
  { k: "fee", label: "Average profit per deal", min: 2500, max: 25000, step: 2500, fmt: (v) => `$${v.toLocaleString("en-US")}` },
];
const usd = (n) => `$${(Math.round(n / 1000) * 1000).toLocaleString("en-US")}`;
const count = (n) => (n < 3 ? n.toFixed(1).replace(/\.0$/, "") : String(Math.round(n)));

// Plain arithmetic on the visitor's own numbers:
// leads × share missed × close rate × 12 months × profit per deal.
// The low end counts missed leads closing at half the usual rate.
export default function LostDealsCalculator() {
  const [v, setV] = useState(START);
  const touched = useRef(false);
  const missedLeads = Math.round(v.leads * (v.missed / 100) * 12);
  const high = v.leads * (v.missed / 100) * (v.close / 100) * 12;
  const low = high / 2;
  const money = `${usd(low * v.fee)}–${usd(high * v.fee)}`;
  const deals = `${count(low)} to ${count(high)}`;

  useEffect(() => {
    if (touched.current) setCalc(`${v.leads} leads a month, ${v.missed}% missed, ${v.close}% close rate, $${v.fee.toLocaleString("en-US")} per deal. Estimate: ${deals} deals and ${money} a year.`);
  }, [v, deals, money]);

  const change = (k) => (e) => {
    if (!touched.current) trackEvent("calculator_used");
    touched.current = true;
    const n = +e.target.value;
    setV((s) => ({ ...s, [k]: n }));
  };

  return (
    <section id="calculator" className="bg-deep section scroll-mt-16">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <Reveal>
          <h2 className="h-section">What are missed leads costing you?</h2>
          <p className="lead mt-4 max-w-xl text-soft">Move the sliders to match your business.</p>
          <LeadHouses missed={v.missed} className="mt-9" />
          <details className="group mt-7 border-t border-white/20 pt-4 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 font-semibold">How we work this out <ChevronDown className="h-5 w-5 text-brand-orange transition group-open:rotate-180" aria-hidden /></summary>
            <div className="grid gap-2 pb-2 pt-1 text-[17px] text-soft">
              <p>Missed leads in a year × your close rate × your profit per deal.</p>
              <p>With your numbers, that's {missedLeads.toLocaleString("en-US")} missed leads a year. The high end assumes they would close as often as the leads you reach. The low end assumes half as often, because missed leads can be harder to win.</p>
              <p>It's an estimate based on what you enter. It isn't a promise of results.</p>
            </div>
          </details>
        </Reveal>
        <Reveal delay={80} className="panel p-5 text-white sm:p-8">
          <div className="grid gap-3.5">
            {FIELDS.map((f) => (
              <div key={f.k}>
                <div className="flex items-baseline justify-between gap-4">
                  <label htmlFor={`calc-${f.k}`} className="text-[17px] leading-snug text-soft">{f.label}</label>
                  <output htmlFor={`calc-${f.k}`} className="text-[21px] font-bold tabular-nums">{f.fmt(v[f.k])}</output>
                </div>
                <input
                  id={`calc-${f.k}`} type="range" className="range" min={f.min} max={f.max} step={f.step} value={v[f.k]}
                  aria-valuetext={String(f.fmt(v[f.k]))}
                  style={{ "--p": `${((v[f.k] - f.min) / (f.max - f.min)) * 100}%` }}
                  onChange={change(f.k)}
                />
              </div>
            ))}
          </div>
          <div className="mt-5 border-t border-white/15 pt-5" aria-live="polite" aria-atomic="true">
            <p className="text-soft">Estimated profit lost each year</p>
            <p className="mt-1.5 whitespace-nowrap text-[clamp(27px,7.8vw,46px)] font-extrabold leading-none tracking-[-0.045em] text-brand-orange lg:text-[clamp(30px,3.5vw,46px)]">{money}</p>
            <p className="mt-3 text-soft">That's about {deals} deals from leads you already paid for.</p>
          </div>
          <Link to="/free-audit" className="btn btn-primary mt-6 w-full">Review my numbers for free</Link>
          <p className="mt-3 text-center text-[15px] text-soft">We'll add them to your form, so you won't type them twice.</p>
        </Reveal>
      </div>
    </section>
  );
}
