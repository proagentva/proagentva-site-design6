import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X, Phone } from "lucide-react";
import Logo from "./Logo";
import Flag from "./Flag";
import { TIERS } from "@/content/tiers";
import { US_PHONE } from "@/lib/contact";

const SOLUTIONS = [
  ...TIERS.map((t) => ({ label: t.name, sub: t.who, href: `/solutions/${t.slug}` })),
  { label: "Custom Tools", sub: "Software built for your operation", href: "/custom-tools" },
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
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    setOpen(false);
    setDrop(false);
  }, [pathname]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? "border-b border-white/10 bg-[#081029]/95 shadow-[0_10px_30px_-15px_rgba(0,0,0,.6)] backdrop-blur-xl" : "bg-transparent"}`}>
      <div className="wrap flex h-[76px] items-center justify-between gap-6">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          <div className="relative" onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}>
            <button className="flex items-center gap-1 rounded-full px-4 py-2 text-[16px] font-semibold text-white/90 hover:text-white" aria-expanded={drop} onClick={() => setDrop((d) => !d)}>
              Solutions <ChevronDown className={`h-4 w-4 transition ${drop ? "rotate-180" : ""}`} />
            </button>
            {drop && (
              <div className="absolute left-0 top-full pt-2">
                <div className="w-[320px] rounded-2xl border border-white/10 bg-[#0D1A45] p-2 shadow-2xl">
                  {SOLUTIONS.map((s) => (
                    <Link key={s.href} to={s.href} className="block rounded-xl px-4 py-3 hover:bg-white/10">
                      <span className="block text-[16px] font-semibold text-white">{s.label}</span>
                      <span className="block text-[14px] text-soft">{s.sub}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          {LINKS.map((l) => (
            <Link key={l.href} to={l.href} className={`rounded-full px-4 py-2 text-[16px] font-semibold hover:text-white ${pathname.startsWith(l.href) ? "text-white" : "text-white/85"}`}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-4 lg:flex">
          <a href={`tel:${US_PHONE.tel}`} className="flex items-center gap-2 text-[15px] font-semibold text-white/90 hover:text-white">
            <Flag country="US" /> {US_PHONE.display}
          </a>
          <Link to="/free-audit" className="btn btn-primary min-h-[46px] px-5 text-[16px]">Free audit</Link>
        </div>
        <button className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white lg:hidden" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="max-h-[calc(100vh-76px)] overflow-y-auto border-t border-white/10 bg-[#081029] lg:hidden">
          <div className="wrap py-4">
            <p className="px-2 pb-2 text-[14px] font-semibold text-brand-amber">Solutions</p>
            {SOLUTIONS.map((s) => (
              <Link key={s.href} to={s.href} className="block rounded-xl px-2 py-3 text-[18px] font-semibold text-white">
                {s.label} <span className="block text-[15px] font-normal text-soft">{s.sub}</span>
              </Link>
            ))}
            <div className="my-3 h-px bg-white/10" />
            {LINKS.concat([{ label: "FAQ", href: "/faq" }, { label: "Contact", href: "/contact" }]).map((l) => (
              <Link key={l.href} to={l.href} className="block rounded-xl px-2 py-3 text-[18px] font-semibold text-white">{l.label}</Link>
            ))}
            <div className="mt-4 grid gap-3">
              <Link to="/free-audit" className="btn btn-primary w-full">Get your free audit</Link>
              <a href={`tel:${US_PHONE.tel}`} className="btn btn-ghost w-full"><Phone className="h-4 w-4" /> Call {US_PHONE.display}</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
