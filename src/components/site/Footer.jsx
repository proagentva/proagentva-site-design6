import { Link } from "react-router-dom";
import Logo from "./Logo";
import Flag from "./Flag";
import { PHONES, EMAIL, ADDRESS } from "@/lib/contact";
import { TIERS } from "@/content/tiers";

const COLS = [
  { title: "Solutions", links: [...TIERS.map((t) => ({ label: t.name, href: `/solutions/${t.slug}` })), { label: "Custom Tools", href: "/custom-tools" }] },
  { title: "Company", links: [{ label: "Results", href: "/results" }, { label: "About", href: "/about" }, { label: "Tools we know", href: "/tools" }, { label: "Pricing", href: "/pricing" }, { label: "FAQ", href: "/faq" }] },
  { title: "Get started", links: [{ label: "Free operations audit", href: "/free-audit" }, { label: "Contact", href: "/contact" }] },
];

export default function Footer() {
  return (
    <footer className="bg-[#060C22] text-white">
      <div className="wrap grid gap-12 py-16 lg:grid-cols-[1.3fr_2fr]">
        <div>
          <Logo dock />
          <p className="mt-5 max-w-sm text-[16px] text-soft">We run the operations behind U.S. real estate businesses — acquisitions, marketing, back office and the tools that hold it together.</p>
          <div className="mt-6 grid gap-2.5 text-[16px]">
            {PHONES.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`} className="inline-flex items-center gap-2.5 hover:text-brand-amber">
                <Flag country={p.country} /> <span className="w-9 text-[13px] font-bold text-soft">{p.label}</span> {p.display}
              </a>
            ))}
            <a href={`mailto:${EMAIL}`} className="hover:text-brand-amber">{EMAIL}</a>
            <span className="text-[15px] text-soft">{ADDRESS}</span>
          </div>
        </div>
        <div className="grid gap-10 sm:grid-cols-3">
          {COLS.map((c) => (
            <div key={c.title}>
              <p className="text-[15px] font-bold text-brand-amber">{c.title}</p>
              <ul className="mt-4 grid gap-2.5">
                {c.links.map((l) => (
                  <li key={l.href}><Link to={l.href} className="text-[16px] text-white/85 hover:text-white">{l.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-3 py-6 text-[14px] text-soft sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Pro Agent VA Services. All rights reserved.</span>
          <span className="flex gap-5">
            <Link to="/privacy-policy" className="hover:text-white">Privacy</Link>
            <Link to="/terms" className="hover:text-white">Terms</Link>
            <Link to="/refund-policy" className="hover:text-white">Refund policy</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
