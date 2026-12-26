import iconColor from "@/assets/brand/icon-color.webp";

export function LogoMark({ className = "", ...rest }) {
  return <img src={iconColor} alt="" width="256" height="256" draggable={false} className={`object-contain ${className}`} {...rest} />;
}

export default function Logo({ dark = true, className = "" }) {
  return (
    <a href="/" className={`inline-flex items-center gap-2.5 ${className}`} aria-label="Pro Agent VA Services — home">
      <LogoMark className="h-11 w-11" />
      <span className="flex flex-col leading-none">
        <span className={`text-[17px] font-extrabold uppercase tracking-tight ${dark ? "text-white" : "text-coal-900"}`}>Pro Agent</span>
        <span className="mt-1 text-[11px] font-bold uppercase tracking-[0.22em] text-brand-sky">VA Services</span>
      </span>
    </a>
  );
}
