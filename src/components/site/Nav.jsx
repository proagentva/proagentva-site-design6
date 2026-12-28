import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import Logo from "./Logo";
import Flag from "./Flag";
import TopBar from "./TopBar";
import { SERVICES } from "@/content/services";
import { US_PHONE } from "@/lib/contact";

const LINKS = [
  { label: "Results", href: "/results" },
  { label: "About", href: "/about" },
  { label: "Resources", href: "/resources" },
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
      {/* Moving bar above the menu. It folds away once you scroll. */}
      <div className={`grid transition-[grid-template-rows] duration-300 ${scrolled || open ? "grid-rows-[0fr]" : "grid-rows-[1fr]"}`}>
        <div className="overflow-hidden"><TopBar hidden={scrolled || open} /></div>
      </div>
      <div className="wrap flex h-[76px] items-center justify-between gap-6">
        <Logo />
        <nav className="hidden items-center lg:flex" aria-label="Main">
          <div className="relative" onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setDrop(false)}>
            <button className={`flex min-h-[44px] items-center gap-1 px-4 text-[16px] font-semibold hover:text-white ${pathname.startsWith("/services") ? "text-brand-amber" : "text-white/90"}`} aria-expanded={drop} aria-controls="services-menu" onClick={() => setDrop((d) => !d)}>
              Services <ChevronDown className={`h-4 w-4 transition ${drop ? "rotate-180" : ""}`} aria-hidden />
            </button>
            {drop && (
              <div id="services-menu" className="absolute left-0 top-full pt-1">
                <div className="w-[340px] rounded-2xl border border-white/15 bg-coal-900 p-2 shadow-2xl">
                  {SERVICES.map(({ slug, name, sub, Icon }) => (
                    <Link key={slug} to={`/services/${slug}`} className="flex items-center gap-4 rounded-xl px-3.5 py-3 hover:bg-white/10">
                      <Icon className="h-6 w-6 shrink-0 text-brand-orange" aria-hidden />
                      <span><span className="block text-[17px] font-semibold">{name}</span><span className="block text-[15px] leading-snug text-soft">{sub}</span></span>
                    </Link>
                  ))}
                  <Link to="/services" className="mt-1 block rounded-xl border-t border-white/10 px-3.5 py-3 text-[16px] font-semibold hover:bg-white/10">See all services</Link>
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
          <Link to="/free-audit" className="btn btn-primary min-h-[46px] px-5 text-[16px]">Free Audit</Link>
        </div>
        <button className="grid h-12 w-12 place-items-center rounded-xl border border-white/25 lg:hidden" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <div className="max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-white/15 bg-coal-950 lg:hidden">
          <div className="wrap pb-32 pt-3">
            <p className="pb-1 pt-2 text-[16px] text-soft">Services</p>
            {SERVICES.map(({ slug, name, sub, Icon }) => (
              <Link key={slug} to={`/services/${slug}`} className="flex items-center gap-4 py-2.5"><Icon className="h-6 w-6 shrink-0 text-brand-orange" aria-hidden /><span className="text-[19px] font-semibold leading-snug">{name}<span className="block text-[16px] font-normal text-soft">{sub}</span></span></Link>
            ))}
            <div className="my-3 h-px bg-white/15" />
            {[...LINKS, { label: "FAQ", href: "/faq" }, { label: "Contact", href: "/contact" }].map((l) => (
              <Link key={l.href} to={l.href} className="flex min-h-[48px] items-center text-[19px] font-semibold">{l.label}</Link>
            ))}
            <a href={`tel:${US_PHONE.tel}`} className="btn btn-ghost mt-4 w-full"><Phone className="h-5 w-5" /> {US_PHONE.display}</a>
          </div>
        </div>
      )}
    </header>
  );
}
