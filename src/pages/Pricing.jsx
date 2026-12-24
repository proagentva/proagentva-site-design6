import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/site/CtaBand";
import { Ph } from "@/components/site/Ph";
import CostSlider from "@/components/sections/CostSlider";
import FaqList from "@/components/sections/FaqList";
import usePageMeta from "@/hooks/usePageMeta";
import { TIERS } from "@/content/tiers";
import { FAQ } from "@/content/faq";

export default function Pricing() {
  usePageMeta({ title: "Pricing | Pro Agent VA Services", description: "Pricing for ProAgent VA operations systems, from Starter to Enterprise.", path: "/pricing" });
  return (
    <PageShell>
      <PageHero kicker="Pricing" title="Pay for results, not hours." sub="Every system is priced monthly, with a guarantee on the results we agree on." />
      <section className="bg-light py-24">
        <div className="wrap grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {TIERS.map((t, i) => (
            <Reveal key={t.slug} delay={i * 80} className={`card relative flex flex-col p-7 ${t.highlight ? "ring-2 ring-brand-orange" : ""}`}>
              {t.highlight && <span className="chip absolute -top-4 left-7 text-white" style={{ background: "linear-gradient(135deg,#FF6A00,#FFA048)" }}>Most popular</span>}
              <p className="text-[15px] font-semibold text-brand-orange">{t.who}</p>
              <h2 className="mt-1 text-[28px] text-navy-900">{t.name}</h2>
              <p className="mt-4 text-[34px] font-extrabold text-navy-900"><Ph>$ / mo</Ph></p>
              <p className="mt-2 text-[16px] text-body-muted">{t.outcome}</p>
              <ul className="mt-6 grid gap-2.5">{t.includes.map((x) => <li key={x} className="flex gap-2.5 text-[16px]"><Check className="mt-1 h-4 w-4 shrink-0 text-green-600" />{x}</li>)}</ul>
              <Link to={t.slug === "enterprise" ? "/contact" : "/free-audit"} className={`btn mt-8 ${t.highlight ? "btn-primary" : "btn-outline"}`}>
                {t.slug === "enterprise" ? "Talk to us" : "Get an audit"} <ArrowRight className="h-5 w-5" />
              </Link>
            </Reveal>
          ))}
        </div>
        <p className="wrap mt-8 text-[16px] text-body-muted">Prices, contract terms and the guarantee: <Ph>to be finalized</Ph></p>
      </section>
      <CostSlider />
      <FaqList items={FAQ.filter((f) => /cost|contract|work for us/i.test(f.q))} title="Pricing questions" />
      <CtaBand />
    </PageShell>
  );
}
