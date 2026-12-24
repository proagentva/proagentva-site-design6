// Placeholders for content Saif will supply. Inline text and block versions.
export function Ph({ children }) {
  return <span className="ph" title="Placeholder — content to be provided">{children}</span>;
}

export function PhBlock({ label, className = "", style }) {
  return (
    <div className={`ph-block ${className}`} style={style} role="img" aria-label={`Placeholder: ${label}`}>
      <span className="text-[12px] font-bold uppercase tracking-wider opacity-80">Placeholder</span>
      <span className="mt-1">{label}</span>
    </div>
  );
}

// Renders text where "{ph:...}" marks a placeholder.
export function WithPh({ text }) {
  const parts = text.split(/(\{ph:[^}]+\})/g);
  return parts.map((p, i) => (p.startsWith("{ph:") ? <Ph key={i}>{p.slice(4, -1)}</Ph> : <span key={i}>{p}</span>));
}
