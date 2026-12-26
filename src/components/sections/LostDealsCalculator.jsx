import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { setCalc } from "@/lib/calcStore";

const FIELDS = [
  { k: "leads", label: "Seller leads a month", min: 10, max: 500, step: 10, fmt: (v) => v },
  { k: "missed", label: "Leads you never reach or follow up", min: 5, max: 80, step: 5, fmt: (v) => `${v}%` },
  { k: "close", label: "Reached leads you close", min: 1, max: 15, step: 1, fmt: (v) => `${v}%` },
  { k: "fee", label: "Average profit per deal", min: 2500, max: 50000, step: 2500, fmt: (v) => `$${v.toLocaleString("en-US")}` },
];

// Plain arithmetic on the visitor's own numbers:
// leads × share missed × close rate × 12 months × profit per deal.
export default function LostDealsCalculator() {
  const [v, setV] = useState({ leads: 80, missed: 30, close: 4, fee: 10000 });
  const touched = useRef(false);
  const deals = v.leads * (v.missed / 100) * (v.close / 100) * 12;
  const money = Math.round((deals * v.fee) / 1000) * 1000;
  const dealsText = deals < 10 ? deals.toFixed(1).replace(/\.0$/, "") : Math.round(deals);

  useEffect(() => {
    if (touched.current) setCalc(`${v.leads} leads/month, ${v.missed}% missed, ${v.close}% close rate, $${v.fee} per deal = about ${dealsText} deals and $${money} a year`);
  }, [v, dealsText, money]);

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
      <div className="mt-2 border-t border-white/15 pt-3" aria-live="polite" aria-atomic="true">
        <p className="text-[17px] text-soft">You could be losing about</p>
        <p className="text-[44px] font-extrabold leading-none tracking-[-0.04em] text-brand-orange sm:text-[50px]">${money.toLocaleString("en-US")} <span className="text-[20px] font-bold tracking-normal text-white">a year</span></p>
        <p className="mt-2 text-[17px] text-soft">That's about {dealsText} {dealsText === "1" ? "deal" : "deals"} from leads you already paid for.</p>
      </div>
      <Link to="/free-audit" className="btn btn-ghost mt-4 w-full">Check my numbers for free</Link>
      <p className="mt-2.5 text-[14px] leading-snug text-soft">An estimate. It assumes missed leads would close at the same rate as the ones you reach.</p>
    </div>
  );
}
