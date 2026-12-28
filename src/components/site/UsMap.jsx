import { US_STATES } from "@/content/usMap";

const LABEL = { NJ: [28, -6], DE: [30, 18], MD: [-28, 20] };

// The northeast states are tiny, so their houses are smaller and nudged apart.
const SMALL = { NJ: "translate(3 -4) scale(.62)", DE: "translate(6 8) scale(.62)", MD: "translate(-10 4) scale(.62)" };

// U.S. map with the states our clients are in highlighted, each with a house on it.
export default function UsMap({ className = "" }) {
  const clients = US_STATES.filter((s) => s.a);
  return (
    <svg viewBox="0 0 975 610" className={`usmap ${className}`} role="img" aria-label={`Clients in ${clients.map((s) => s.n).join(", ")}`}>
      {US_STATES.map((s) => (
        <path key={s.n} d={s.d} className={s.a ? "st-on" : "st-off"}><title>{s.n}</title></path>
      ))}
      {clients.map((s, i) => (
        <g key={s.a} transform={`translate(${s.c[0]} ${s.c[1]})`}>
          <g className="mpin" style={{ "--i": i }}>
            <g transform={SMALL[s.a]}>
            <path d="M-14 0V-15H-19L0-34 19-15H14V0Z" fill="#FF6A2B" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M-4 0v-10h8V0Z" fill="#fff" />
            </g>
          </g>
          <text x={(LABEL[s.a] || [0, 22])[0]} y={(LABEL[s.a] || [0, 22])[1]} textAnchor="middle" className="mlabel">{s.a}</text>
        </g>
      ))}
    </svg>
  );
}
