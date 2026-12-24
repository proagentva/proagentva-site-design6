import Reveal from "./Reveal";

export default function SectionHead({ kicker, title, sub, center = false, dark = false, className = "" }) {
  return (
    <Reveal className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {kicker && <p className={`mb-3 text-[16px] font-semibold ${dark ? "text-brand-amber" : "text-brand-orange"}`}>{kicker}</p>}
      <h2 className={`h-section ${dark ? "text-white" : "text-navy-900"}`}>{title}</h2>
      {sub && <p className={`lead mt-5 ${dark ? "text-soft" : "text-body-muted"}`}>{sub}</p>}
    </Reveal>
  );
}
