import { useEffect, useId, useState } from "react";

// A small skyline with exactly 100 windows, one for every 100 leads.
// Lit windows are leads you reach; dark ones are the share you miss.
const BUILDINGS = [[2, 2, "house"], [3, 5], [4, 6], [3, 4], [4, 7], [3, 4], [5, 1, "low"]];
const GROUND = 170;
const WINDOWS = [];
const SHAPES = [];
let x = 4;
for (const [cols, rows, kind] of BUILDINGS) {
  const w = cols * 17 + 15;
  const h = rows * 20 + (kind ? 18 : 16);
  SHAPES.push({ x, w, h, kind });
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) WINDOWS.push({ x: x + 11 + c * 17, y: GROUND - h + 11 + r * 20 });
  x += w + 8;
}
// A fixed shuffle, so the dark windows are scattered evenly.
const ORDER = WINDOWS.map((_, i) => (i * 37 + 11) % 100);

export default function LeadWindows({ missed, className = "" }) {
  const [on, setOn] = useState(false);
  const [shift, setShift] = useState(0);
  const id = useId().replace(/:/g, "");
  useEffect(() => {
    const t = setTimeout(() => setOn(true), 350);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => clearTimeout(t);
    // Every couple of seconds one lead gets away and another is reached.
    const timer = setInterval(() => !document.hidden && setShift((s) => (s + 1) % 100), 1900);
    return () => { clearTimeout(t); clearInterval(timer); };
  }, []);
  return (
    <figure className={className}>
      <svg viewBox="0 0 570 172" className="block w-full max-w-[510px]" role="img" aria-label={`Out of 100 leads, ${100 - missed} are reached and ${missed} are missed`}>
        <defs>
          <linearGradient id={`wall-${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3A3A3A" /><stop offset="1" stopColor="#191919" /></linearGradient>
          <linearGradient id={`lit-${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFC79E" /><stop offset="1" stopColor="#FF7D3F" /></linearGradient>
        </defs>
        {SHAPES.map((b) => (
          <g key={b.x}>
            {b.kind === "house" && <path d={`M${b.x - 5} ${GROUND - b.h}L${b.x + b.w / 2} ${GROUND - b.h - 26}L${b.x + b.w + 5} ${GROUND - b.h}Z`} fill="#454545" />}
            <rect x={b.x} y={GROUND - b.h} width={b.w} height={b.h} rx={b.kind ? 1 : 3} fill={`url(#wall-${id})`} stroke="rgba(255,255,255,.14)" />
          </g>
        ))}
        {WINDOWS.map((p, i) => {
          const lit = on && (ORDER[i] + shift) % 100 >= missed;
          return (
            <g key={i}>
              <rect x={p.x} y={p.y} width="10" height="13" rx="1.5" fill="#0E0E0E" stroke="rgba(255,255,255,.16)" strokeWidth=".8" />
              <rect x={p.x} y={p.y} width="10" height="13" rx="1.5" fill={`url(#lit-${id})`} className="lw" style={{ opacity: lit ? 1 : 0, transitionDelay: `${(i % 12) * 28}ms` }} />
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-3 text-[16px] leading-snug text-soft">100 windows, 100 leads. The {missed} dark ones never heard back from you.</figcaption>
    </figure>
  );
}
