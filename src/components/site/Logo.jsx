import iconColor from "@/assets/brand/icon-color.webp";

export function LogoMark({ className = "", ...rest }) {
  return <img src={iconColor} alt="" width="256" height="256" draggable={false} className={`object-contain ${className}`} {...rest} />;
}

export default function Logo({ dark = true, className = "", dock = false }) {
  return (
    <a href="/" className={`inline-flex items-center gap-2.5 ${className}`} aria-label="Pro Agent VA Services — home">
      <LogoMark className={`h-10 w-10 ${dock ? "float-hide" : ""}`} {...(dock ? { "data-dock": "", "data-size": "40" } : {})} />
      <span className="flex flex-col leading-none">
        <span className={`text-[17px] font-extrabold uppercase tracking-tight ${dark ? "text-white" : "text-navy-900"}`}>Pro Agent</span>
        <span className="mt-1 text-[10.5px] font-bold uppercase tracking-[0.22em] text-brand-sky">VA Services</span>
      </span>
    </a>
  );
}
