import Reveal from "./Reveal";

export default function SectionHead({ title, sub, center = false, dark = false, className = "", id }) {
  return (
    <Reveal className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <h2 id={id} className={`h-section ${dark ? "text-white" : "text-coal-900"}`}>{title}</h2>
      {sub && <p className={`lead mt-4 ${dark ? "text-soft" : "text-body-muted"}`}>{sub}</p>}
    </Reveal>
  );
}
