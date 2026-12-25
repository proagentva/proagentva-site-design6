import { US_STATES } from "@/content/usMap";

// U.S. map with the states our clients are in highlighted and pinned.
// variant "hero": dark, glowing, no labels. variant "light": card map with labels.
export default function UsMap({ variant = "light", className = "" }) {
  const hero = variant === "hero";
  const clients = US_STATES.filter((s) => s.a);
  const LABEL = { NJ: [26, -8], DE: [28, 16], MD: [-26, 18] };
  return (
    <svg viewBox="0 0 975 610" className={`usmap ${hero ? "usmap-hero" : "usmap-light"} ${className}`} role="img" aria-label={`Clients in ${clients.map((s) => s.n).join(", ")}`}>
      <defs>
        <radialGradient id={`pinGlow-${variant}`}>
          <stop offset="0" stopColor="#FF8A2A" stopOpacity=".7" />
          <stop offset="1" stopColor="#FF8A2A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g>
        {US_STATES.map((s) => (
          <path key={s.n} d={s.d} className={s.a ? "st-on" : "st-off"}>
            <title>{s.n}</title>
          </path>
        ))}
      </g>
      <g>
        {clients.map((s, i) => (
          <g key={s.a} className="mpin" style={{ "--i": i }} transform={`translate(${s.c[0]} ${s.c[1]})`}>
            <circle r="34" fill={`url(#pinGlow-${variant})`} className="mpulse" />
            <path d="M0 0c-9-12-15-19-15-27a15 15 0 1 1 30 0c0 8-6 15-15 27Z" fill="#FF6A00" stroke="#fff" strokeWidth="2.5" />
            <circle cy="-27" r="5.5" fill="#fff" />
            {!hero && (
              <text x={(LABEL[s.a] || [0, 22])[0]} y={(LABEL[s.a] || [0, 22])[1]} textAnchor="middle" className="mlabel">{s.a}</text>
            )}
          </g>
        ))}
      </g>
    </svg>
  );
}
