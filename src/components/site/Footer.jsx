import { Link } from "react-router-dom";
import Logo from "./Logo";
import Flag from "./Flag";
import SocialIcon from "./SocialIcon";
import { PHONES, EMAIL, ADDRESS, SOCIALS } from "@/lib/contact";
import { TIERS } from "@/content/tiers";

const COLS = [
  { title: "Solutions", links: [...TIERS.map((t) => [t.name, `/solutions/${t.slug}`]), ["Marketing", "/marketing"]] },
  { title: "Company", links: [["Results", "/results"], ["About", "/about"], ["Tools", "/tools"], ["Pricing", "/pricing"], ["FAQ", "/faq"]] },
  { title: "Get started", links: [["Free audit", "/free-audit"], ["Contact", "/contact"], ["Our guarantee", "/guarantee"]] },
];

export default function Footer() {
  return (
    <footer className="bg-coal-950 pb-24 text-white lg:pb-0">
      <div className="wrap grid gap-12 py-16 lg:grid-cols-[1.2fr_2fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-soft">One accountable team for the operations behind U.S. real estate businesses.</p>
          <div className="mt-6 grid gap-2.5">
            {PHONES.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`} className="inline-flex items-center gap-2.5 hover:text-brand-amber"><Flag country={p.country} /><span className="w-10 text-[15px] font-bold text-soft">{p.label}</span>{p.display}</a>
            ))}
            <a href={`mailto:${EMAIL}`} className="hover:text-brand-amber">{EMAIL}</a>
            <span className="text-[16px] text-soft">{ADDRESS}</span>
            <span className="mt-3 flex gap-3">
              {SOCIALS.map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Pro Agent VA on ${s.label}`} title={s.label} className="social"><SocialIcon name={s.label} /></a>
              ))}
            </span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          {COLS.map((c) => (
            <div key={c.title}>
              <p className="font-bold">{c.title}</p>
              <ul className="mt-3 grid gap-2">{c.links.map(([l, h]) => <li key={h}><Link to={h} className="text-[17px] text-soft hover:text-white">{l}</Link></li>)}</ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-3 py-6 text-[15px] text-soft">
          <span>© 2026 Pro Agent VA Services</span>
          
          <span className="flex gap-5"><Link to="/privacy-policy" className="hover:text-white">Privacy</Link><Link to="/terms" className="hover:text-white">Terms</Link></span>
        </div>
      </div>
    </footer>
  );
}
