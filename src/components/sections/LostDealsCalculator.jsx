import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import LeadWindows from "./LeadWindows";
import { setCalc } from "@/lib/calcStore";

export const CALC_START = { leads: 80, missed: 30, close: 4, fee: 10000 };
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
export default function LostDealsCalculator({ v, setV }) {
  const touched = useRef(false);
  const high = v.leads * (v.missed / 100) * (v.close / 100) * 12;
  const low = high / 2;
  const money = `${usd(low * v.fee)}–${usd(high * v.fee)}`;
  const deals = `${count(low)} to ${count(high)}`;

  useEffect(() => {
    if (touched.current) setCalc(`${v.leads} leads/month, ${v.missed}% missed, ${v.close}% close rate, $${v.fee} per deal = about ${deals} deals and ${money} a year`);
  }, [v, deals, money]);

  return (
    <div className="panel p-5 text-white sm:p-6">
      <h2 className="text-[24px] leading-tight sm:text-[26px]">What are missed leads costing you?</h2>
      <div className="mt-3 grid gap-1">
        {FIELDS.map((f) => (
          <div key={f.k}>
            <div className="flex items-baseline justify-between gap-4 text-[16px]">
              <label htmlFor={`calc-${f.k}`} className="text-soft">{f.label}</label>
              <output htmlFor={`calc-${f.k}`} className="text-[18px] font-bold tabular-nums">{f.fmt(v[f.k])}</output>
            </div>
            <input
              id={`calc-${f.k}`} type="range" className="range" min={f.min} max={f.max} step={f.step} value={v[f.k]}
              aria-valuetext={String(f.fmt(v[f.k]))}
              style={{ "--p": `${((v[f.k] - f.min) / (f.max - f.min)) * 100}%` }}
              onChange={(e) => { touched.current = true; const n = +e.target.value; setV((s) => ({ ...s, [f.k]: n })); }}
            />
          </div>
        ))}
      </div>
      <LeadWindows missed={v.missed} className="mt-3 lg:hidden" />
      <div className="mt-2 border-t border-white/15 pt-3" aria-live="polite" aria-atomic="true">
        <p className="text-[17px] text-soft">Each year, you could be losing</p>
        <p className="mt-1 whitespace-nowrap text-[clamp(27px,8.2vw,42px)] font-extrabold leading-none tracking-[-0.045em] text-brand-orange lg:text-[35px] xl:text-[42px]">{money}</p>
        <p className="mt-2.5 text-[17px] text-soft">That's {deals} deals from leads you already paid for.</p>
      </div>
      <Link to="/free-audit" className="btn btn-ghost mt-4 w-full">Check my numbers for free</Link>
      <p className="mt-2.5 text-[14px] leading-snug text-soft">An estimate. The low end assumes missed leads close half as often as the ones you reach.</p>
    </div>
  );
}
