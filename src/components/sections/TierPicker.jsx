import { useState } from "react";
import Dock from "../site/Dock";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import SectionHead from "../site/SectionHead";
import Reveal from "../site/Reveal";
import { TIERS } from "@/content/tiers";
import { trackEvent } from "@/lib/analytics";

// "Which one are you?" — sends each visitor to the tier built for their stage.
export default function TierPicker() {
  const [sel, setSel] = useState(1);
  const t = TIERS[sel];
  return (
    <section className="bg-deep py-24" aria-labelledby="picker-title">
      <div className="wrap">
        <div className="mb-8 hidden justify-center lg:flex"><Dock size={90} /></div>
        <SectionHead dark center kicker="Built for your stage" title={<span id="picker-title">Which one are you?</span>} sub="Pick where your business is today. We'll show you the system built for it." />
        <Reveal className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" role="tablist" aria-label="Business stage">
          {TIERS.map((x, i) => (
            <button
              key={x.slug}
              role="tab"
              aria-selected={sel === i}
              onClick={() => { setSel(i); trackEvent("tier_picked", { tier: x.slug }); }}
              className={`rounded-2xl px-5 py-5 text-left transition ${sel === i ? "bg-white text-navy-900 shadow-[0_20px_50px_-20px_rgba(255,106,0,.6)] ring-2 ring-brand-orange" : "glass text-white hover:bg-white/10"}`}
            >
              <span className={`block text-[15px] font-semibold ${sel === i ? "text-brand-orange" : "text-brand-amber"}`}>{x.name}</span>
              <span className="mt-1 block text-[19px] font-bold leading-snug">{x.who}</span>
            </button>
          ))}
        </Reveal>
        <div className="panel mt-6 grid gap-10 p-8 sm:p-10 lg:grid-cols-[1.1fr_1fr]" role="tabpanel">
          <div>
            <p className="text-[16px] font-semibold text-brand-amber">{t.name} · for {t.whoLong.toLowerCase()}</p>
            <h3 className="mt-3 text-[34px] font-extrabold leading-tight sm:text-[42px]">{t.outcome}</h3>
            <p className="mt-4 text-[18px] text-soft">{t.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to={`/solutions/${t.slug}`} className="btn btn-primary">See the {t.name} system <ArrowRight className="h-5 w-5" /></Link>
              <Link to="/free-audit" className="btn btn-ghost">Not sure? Get an audit</Link>
            </div>
          </div>
          <ul className="grid content-start gap-3">
            {t.includes.map((x) => (
              <li key={x} className="flex gap-3 text-[17px] text-white"><Check className="mt-1 h-5 w-5 shrink-0 text-brand-green" />{x}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
