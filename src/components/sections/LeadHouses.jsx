import { useEffect, useId, useState } from "react";
import { HOUSES as SHAPES } from "./houseShapes";

// A street of 20 houses, each one a seller lead. The slider moves in steps of
// 5%, which is exactly one house. Lights on: reached. Lights off: missed.
const PER_ROW = 10;
const STEP = 57;
const ROWS = [66, 142]; // ground line of each row
const HOUSES = Array.from({ length: 20 }, (_, i) => ({ x: (i % PER_ROW) * STEP + STEP / 2, y: ROWS[Math.floor(i / PER_ROW)], kind: (i * 5 + Math.floor(i / PER_ROW) * 2) % 4 }));
// A fixed shuffle, so the dark houses are scattered evenly.
const ORDER = HOUSES.map((_, i) => (i * 7 + 3) % 20);

export default function LeadHouses({ missed, className = "" }) {
  const dark = Math.round(missed / 5);
  const [on, setOn] = useState(false);
  const [shift, setShift] = useState(0);
  const id = useId().replace(/:/g, "");
  useEffect(() => {
    const t = setTimeout(() => setOn(true), 350);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => clearTimeout(t);
    // Every couple of seconds one lead gets away and another is reached.
    const timer = setInterval(() => !document.hidden && setShift((s) => (s + 1) % 20), 2400);
    return () => { clearTimeout(t); clearInterval(timer); };
  }, []);
  return (
    <figure className={className}>
      <svg viewBox="0 0 570 150" className="block w-full max-w-[570px]" role="img" aria-label={`Out of every 20 seller leads, ${20 - dark} are reached and ${dark} are missed`}>
        <defs>
          <linearGradient id={`wall-${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5A5552" /><stop offset="1" stopColor="#35312F" /></linearGradient>
          <linearGradient id={`roof-${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FF8F57" /><stop offset="1" stopColor="#E8571D" /></linearGradient>
          <linearGradient id={`lit-${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF0DC" /><stop offset="1" stopColor="#FFC187" /></linearGradient>
        </defs>
        {ROWS.map((y) => <path key={y} d={`M0 ${y + 0.75}H570`} stroke="rgba(255,255,255,.2)" strokeWidth="1.5" />)}
        {HOUSES.map((h, i) => {
          const lit = on && (ORDER[i] + shift) % 20 >= dark;
          const p = SHAPES[h.kind];
          return (
            <g key={i} transform={`translate(${h.x} ${h.y})`}>
              <path d={p.wall} fill="#202020" stroke="#3A3A3A" />
              <path d={p.roof} fill="#333" />
              <path d={p.glass} fill="#0B0B0B" />
              <path d={p.door} fill="#121212" />
              <g className="lw" style={{ opacity: lit ? 1 : 0, transitionDelay: `${(i % 10) * 45}ms` }}>
                <path d={p.wall} fill={`url(#wall-${id})`} />
                <path d={p.roof} fill={`url(#roof-${id})`} />
                <path d={p.glass} fill={`url(#lit-${id})`} />
                <path d={p.door} fill="#1B1715" />
              </g>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-3 text-[16px] leading-snug text-soft">Out of every 20 seller leads, the {dark} dark {dark === 1 ? "one never hears" : "ones never hear"} back from you.</figcaption>
    </figure>
  );
}
