import { useEffect, useId, useState } from "react";

// A street of 20 houses, each one a seller lead. The slider moves in steps of
// 5%, which is exactly one house. Lights on: reached. Lights off: missed.
const PER_ROW = 10;
const STEP = 57;
const ROWS = [66, 142]; // ground line of each row
const HOUSES = Array.from({ length: 20 }, (_, i) => ({ x: (i % PER_ROW) * STEP + STEP / 2, y: ROWS[Math.floor(i / PER_ROW)], kind: (i * 5 + Math.floor(i / PER_ROW) * 2) % 4 }));
// A fixed shuffle, so the dark houses are scattered evenly.
const ORDER = HOUSES.map((_, i) => (i * 7 + 3) % 20);

// Four house shapes, up to 52 units wide, standing on y = 0.
const SHAPES = [
  // gable front
  { wall: "M-20 0V-27L0-45 20-27V0Z", roof: "M-26-23-23-19 0-40 23-19 26-23 0-47Z", glass: "M-14-20h9v9h-9zM5-20h9v9H5zM-4-34h8v7h-8z", door: "M-4 0v-13h8V0Z" },
  // long ranch with chimney
  { wall: "M-24 0V-21H24V0Z", roof: "M-27-20-17-36H17L27-20ZM9-36v-7h7v7z", glass: "M-19-16h10v8h-10zM8-16h11v8H8z", door: "M-4 0v-14h8V0Z" },
  // two-storey with a lower wing
  { wall: "M-22 0V-36H4V0ZM4 0V-18H23V0Z", roof: "M-26-34-9-49 8-34ZM2-17 14-28 27-17Z", glass: "M-18-31h7v8h-7zM-7-31h7v8h-7zM-18-15h9v8h-9zM11-13h7v7h-7z", door: "M-5 0v-13h7V0Z" },
  // two gables
  { wall: "M-23 0V-22H23V0ZM-19-22-9-34 1-22Z", roof: "M-26-20-9-41 4-25H27V-20H4L-9-35-22-18ZM4-25 12-35H22L27-25Z", glass: "M-17-16h8v9h-8zM10-15h9v8h-9z", door: "M-3 0v-14h8V0Z" },
];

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
