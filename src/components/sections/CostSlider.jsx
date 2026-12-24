import { useState } from "react";
import Dock from "../site/Dock";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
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
    <section className="bg-mist py-24">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionHead kicker="Cost comparison" title="What the same hours cost in-house." sub="Move the slider to your weekly hours. U.S. figures are wages only — before payroll tax, benefits, training and turnover." />
          <Dock size={90} className="mt-12 hidden lg:block" />
        </div>
        <Reveal className="card p-8 sm:p-10">
          <label htmlFor="hours" className="flex items-baseline justify-between text-[18px] font-semibold text-navy-900">
            Hours per week <span className="text-[34px] font-extrabold">{hrs}</span>
          </label>
          <input id="hours" type="range" min={10} max={80} step={5} value={hrs} onChange={(e) => setHrs(+e.target.value)} className="mt-4 h-3 w-full cursor-pointer accent-[#FF6A00]" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-mist-100 p-5">
              <p className="text-[15px] font-semibold text-body-muted">U.S. hire per month</p>
              <p className="mt-1 text-[28px] font-extrabold text-navy-900">{fmt(us[0])}–{fmt(us[1])}</p>
              <p className="text-[14px] text-body-muted">at ${US_RATE[0]}–{US_RATE[1]}/hr</p>
            </div>
            <div className="rounded-2xl p-5 text-white" style={{ background: "linear-gradient(135deg,#0F1D4A,#1E3A8A)" }}>
              <p className="text-[15px] font-semibold text-soft">ProAgent VA per month</p>
              <p className="mt-1 text-[28px] font-extrabold">{fmt(ours)}</p>
              <p className="text-[14px] text-soft"><Ph>rate to confirm</Ph></p>
            </div>
          </div>
          <p className="mt-6 text-[19px] font-semibold text-navy-900">You keep <span className="text-green-700">{fmt(saved[0])}–{fmt(saved[1])}</span> a year.</p>
          <Link to="/free-audit" className="btn btn-primary mt-6 w-full">Get your exact numbers <ArrowRight className="h-5 w-5" /></Link>
        </Reveal>
      </div>
    </section>
  );
}
