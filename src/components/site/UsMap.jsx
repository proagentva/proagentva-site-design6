import { US_STATES } from "@/content/usMap";

const LABEL = { NJ: [28, -6], DE: [30, 18], MD: [-28, 20] };

// U.S. map with the states our clients are in highlighted and pinned.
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
            <path d="M0 0c-9-12-15-19-15-27a15 15 0 1 1 30 0c0 8-6 15-15 27Z" fill="#FF6A2B" stroke="#fff" strokeWidth="2.5" />
            <circle cy="-27" r="5.5" fill="#fff" />
          </g>
          <text x={(LABEL[s.a] || [0, 22])[0]} y={(LABEL[s.a] || [0, 22])[1]} textAnchor="middle" className="mlabel">{s.a}</text>
        </g>
      ))}
    </svg>
  );
}
