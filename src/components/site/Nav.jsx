import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, Phone, ShieldCheck, X } from "lucide-react";
import Logo from "./Logo";
import Flag from "./Flag";
import { TIERS } from "@/content/tiers";
import { US_PHONE } from "@/lib/contact";

const SOLUTIONS = [
  ...TIERS.map((t) => ({ label: t.name, sub: t.who, href: `/solutions/${t.slug}` })),
  { label: "Marketing", sub: "Websites, SEO and ads", href: "/marketing" },
  { label: "Compare all", sub: "Find the system that fits you", href: "/solutions" },
];
const LINKS = [
  { label: "Results", href: "/results" },
  { label: "Tools", href: "/tools" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    setOpen(false);
    setDrop(false);
  }, [pathname]);
  useEffect(() => {
    const esc = (e) => e.key === "Escape" && (setOpen(false), setDrop(false));
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 text-white transition-colors duration-300 ${scrolled || open ? "bg-coal-950 shadow-[0_1px_0_rgba(255,255,255,.12)]" : ""}`}>
      {/* The guarantee sits above the menu, and folds away once you scroll */}
      <div className={`grid transition-[grid-template-rows] duration-300 ${scrolled || open ? "grid-rows-[0fr]" : "grid-rows-[1fr]"}`}>
        <div className="overflow-hidden bg-brand-orange text-[#180800]">
          <Link to="/guarantee" tabIndex={scrolled || open ? -1 : 0} className="wrap flex min-h-[44px] items-center justify-center gap-2 py-1.5 text-center text-[15px] font-semibold leading-snug sm:text-[16px]">
            <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden />
            <span>Get results, or get your money back. <span className="whitespace-nowrap underline underline-offset-4">Our guarantee</span></span>
          </Link>
        </div>
      </div>
      <div className="wrap flex h-[76px] items-center justify-between gap-6">
        <Logo />
        <nav className="hidden items-center lg:flex" aria-label="Main">
          <div className="relative" onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}>
            <button className="flex min-h-[44px] items-center gap-1 px-4 text-[16px] font-semibold text-white/90 hover:text-white" aria-expanded={drop} onClick={() => setDrop((d) => !d)}>
              Solutions <ChevronDown className={`h-4 w-4 transition ${drop ? "rotate-180" : ""}`} aria-hidden />
            </button>
            {drop && (
              <div className="absolute left-0 top-full pt-1">
                <div className="w-[310px] rounded-2xl border border-white/15 bg-coal-900 p-2 shadow-2xl">
                  {SOLUTIONS.map((s) => (
                    <Link key={s.href} to={s.href} className="block rounded-xl px-4 py-2.5 hover:bg-white/10">
                      <span className="block text-[16px] font-semibold">{s.label}</span>
                      <span className="block text-[15px] leading-snug text-soft">{s.sub}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          {LINKS.map((l) => (
            <Link key={l.href} to={l.href} aria-current={pathname.startsWith(l.href) ? "page" : undefined} className={`flex min-h-[44px] items-center px-4 text-[16px] font-semibold hover:text-white ${pathname.startsWith(l.href) ? "text-brand-amber" : "text-white/90"}`}>{l.label}</Link>
          ))}
        </nav>
        <div className="hidden items-center gap-5 lg:flex">
          <a href={`tel:${US_PHONE.tel}`} className="hidden items-center gap-2 text-[16px] font-semibold xl:flex"><Flag country="US" /> {US_PHONE.display}</a>
          <Link to="/free-audit" className="btn btn-primary min-h-[46px] px-5 text-[16px]">Free audit</Link>
        </div>
        <button className="grid h-12 w-12 place-items-center rounded-xl border border-white/25 lg:hidden" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <div className="max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-white/15 bg-coal-950 lg:hidden">
          <div className="wrap pb-32 pt-3">
            {SOLUTIONS.map((s) => (
              <Link key={s.href} to={s.href} className="block py-2.5 text-[18px] font-semibold">{s.label}<span className="block text-[16px] font-normal leading-snug text-soft">{s.sub}</span></Link>
            ))}
            <div className="my-3 h-px bg-white/15" />
            {[...LINKS, { label: "FAQ", href: "/faq" }, { label: "Contact", href: "/contact" }].map((l) => (
              <Link key={l.href} to={l.href} className="block py-2.5 text-[18px] font-semibold">{l.label}</Link>
            ))}
            <a href={`tel:${US_PHONE.tel}`} className="btn btn-ghost mt-4 w-full"><Phone className="h-5 w-5" /> {US_PHONE.display}</a>
          </div>
        </div>
      )}
    </header>
  );
}
