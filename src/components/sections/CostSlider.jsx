import { useState } from "react";
import { Link } from "react-router-dom";
import SectionHead from "../site/SectionHead";
import Reveal from "../site/Reveal";
import { Ph } from "../site/Ph";

// Rates to be confirmed with Saif before launch.
const US_RATE = [18, 25];
const OUR_RATE = 5;
const WEEKS = 4.33;
const fmt = (n) => `$${Math.round(n).toLocaleString("en-US")}`;

export default function CostSlider() {
  const [hrs, setHrs] = useState(40);
  const us = US_RATE.map((r) => r * hrs * WEEKS);
  const ours = OUR_RATE * hrs * WEEKS;
  const saved = us.map((u) => (u - ours) * 12);
  return (
    <section className="bg-mist py-20 sm:py-24">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionHead title="What the same hours cost in-house." sub="Move the slider to your weekly hours. U.S. figures are wages only, before payroll tax, benefits, training and turnover." />
        </div>
        <Reveal className="card p-8 sm:p-10">
          <label htmlFor="hours" className="flex items-baseline justify-between text-[18px] font-semibold text-coal-900">
            Hours per week <span className="text-[34px] font-extrabold">{hrs}</span>
          </label>
          <input id="hours" type="range" min={10} max={80} step={5} value={hrs} onChange={(e) => setHrs(+e.target.value)} className="range mt-3" style={{ "--p": `${((hrs - 10) / 70) * 100}%`, "--track": "#DEDEDB" }} />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-mist-100 p-5">
              <p className="text-[16px] font-semibold text-body-muted">U.S. hire per month</p>
              <p className="mt-1 text-[28px] font-extrabold text-coal-900">{fmt(us[0])}–{fmt(us[1])}</p>
              <p className="text-[16px] text-body-muted">at ${US_RATE[0]}–{US_RATE[1]}/hr</p>
            </div>
            <div className="bg-deep-alt rounded-2xl p-5">
              <p className="text-[16px] font-semibold text-soft">ProAgent VA per month</p>
              <p className="mt-1 text-[28px] font-extrabold">{fmt(ours)}</p>
              <p className="text-[16px] text-soft"><Ph>rate to confirm</Ph></p>
            </div>
          </div>
          <p className="mt-6 text-[19px] font-semibold text-coal-900">You keep <span className="text-green-700">{fmt(saved[0])}–{fmt(saved[1])}</span> a year.</p>
          <Link to="/free-audit" className="btn btn-primary mt-6 w-full">Get your exact numbers</Link>
        </Reveal>
      </div>
    </section>
  );
}
