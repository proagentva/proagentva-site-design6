import { useEffect, useId, useState } from "react";
import { Check, PhoneMissed } from "lucide-react";
import { HOUSES } from "./houseShapes";

// Hero scene. Twelve houses, each one a seller lead. They go dark one at a time
// as leads slip away, then light up again once someone answers. It plays twice
// and rests with the lights on.
const ROWS = [[4, 150, 1.9], [4, 292, 2.25], [3, 462, 2.8]]; // [houses, ground, scale]
const LEADS = [];
ROWS.forEach(([n, y, s], r) => {
  const step = 640 / n;
  for (let i = 0; i < n; i++) LEADS.push({ x: step * i + step / 2, y, s, kind: (i + r * 3) % 4 });
});
const LOST = [[1, "Missed call"], [6, "No callback"], [8, "No follow-up"], [3, "Forgotten"], [10, "Called too late"]];
const STEP_MS = 1500;
const LAST = LOST.length + 3; // losing leads, a pause, lights on, rest

export default function LeadStreet({ className = "" }) {
  const id = useId().replace(/:/g, "");
  const [step, setStep] = useState(2);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setStep(3); return; }
    let n = 0;
    const timer = setInterval(() => {
      if (document.hidden) return;
      n++;
      setStep((n + 2) % (LAST + 1));
      if (n + 2 >= 2 * (LAST + 1) - 1) clearInterval(timer);
    }, STEP_MS);
    return () => clearInterval(timer);
  }, []);
  const answered = step > LOST.length + 1;
  const dark = answered ? 0 : Math.min(step, LOST.length);
  const isDark = (i) => LOST.slice(0, dark).some(([h]) => h === i);
  return (
    <div className={`relative ${className}`} role="img" aria-label="A street of houses, each one a seller lead. Houses go dark as calls are missed, then light up again when every lead is answered.">
      <svg viewBox="0 0 640 480" className="block w-full" aria-hidden>
        <defs>
          <linearGradient id={`w${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5E5855" /><stop offset="1" stopColor="#332F2D" /></linearGradient>
          <linearGradient id={`r${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FF8F57" /><stop offset="1" stopColor="#E2521A" /></linearGradient>
          <linearGradient id={`g${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF0DC" /><stop offset="1" stopColor="#FFC187" /></linearGradient>
          <radialGradient id={`p${id}`}><stop offset="0" stopColor="#FF8F57" stopOpacity=".34" /><stop offset="1" stopColor="#FF8F57" stopOpacity="0" /></radialGradient>
          <linearGradient id={`s${id}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".15" stopColor="#fff" stopOpacity=".26" /><stop offset=".85" stopColor="#fff" stopOpacity=".26" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        </defs>
        {ROWS.map(([, y]) => <rect key={y} x="0" y={y} width="640" height="2" fill={`url(#s${id})`} />)}
        {LEADS.map((h, i) => {
          const p = HOUSES[h.kind];
          const off = isDark(i);
          return (
            <g key={i} transform={`translate(${h.x} ${h.y}) scale(${h.s})`}>
              <ellipse cx="0" cy="2" rx="34" ry="6" fill={`url(#p${id})`} className="lw" style={{ opacity: off ? 0 : 1 }} />
              <path d={p.wall} fill="#1B1B1B" stroke="#383838" strokeWidth=".6" />
              <path d={p.roof} fill="#2E2E2E" />
              <path d={p.glass} fill="#0A0A0A" />
              <path d={p.door} fill="#101010" />
              <g className="lw" style={{ opacity: off ? 0 : 1, transitionDelay: answered ? `${h.x * 1.2}ms` : "0ms" }}>
                <path d={p.wall} fill={`url(#w${id})`} />
                <path d={p.roof} fill={`url(#r${id})`} />
                <path d={p.glass} fill={`url(#g${id})`} />
                <path d={p.door} fill="#1B1715" />
              </g>
            </g>
          );
        })}
      </svg>
      {LOST.map(([h, text], i) => {
        const lead = LEADS[h];
        return <span key={text} aria-hidden className={`street-chip ${!answered && dark > i ? "on" : ""}`} style={{ left: `${(lead.x / 640) * 100}%`, top: `${((lead.y - 47 * lead.s) / 480) * 100}%` }}><PhoneMissed className="h-3.5 w-3.5 text-brand-orange" />{text}</span>;
      })}
      <span aria-hidden className={`street-chip street-done ${answered ? "on" : ""}`}><Check className="h-5 w-5" />Every lead answered</span>
    </div>
  );
}
