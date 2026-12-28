import { Link } from "react-router-dom";
import { Check, ShieldCheck } from "lucide-react";
import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import { Ph } from "@/components/site/Ph";
import CostSlider from "@/components/sections/CostSlider";
import Comparison from "@/components/sections/Comparison";
import FaqList from "@/components/sections/FaqList";
import usePageMeta from "@/hooks/usePageMeta";
import { TIERS } from "@/content/tiers";
import { FAQ } from "@/content/faq";

export default function Pricing() {
  usePageMeta({ title: "Pricing | Pro Agent VA Services", description: "Four operations systems for U.S. real estate businesses, with a money-back guarantee on cold calling.", path: "/pricing" });
  return (
    <PageShell>
      <PageHero title="Pay for a result, not a seat.">
        <Link to="/guarantee" className="mt-7 inline-flex min-h-[44px] items-center gap-2 text-[19px] font-semibold hover:text-brand-amber"><ShieldCheck className="h-6 w-6 text-brand-orange" aria-hidden /> Our cold calling comes with a money-back guarantee</Link>
      </PageHero>
      <section className="bg-light py-20">
        <div className="wrap grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {TIERS.map((t) => (
            <div key={t.slug} className={`card flex flex-col p-7 ${t.highlight ? "ring-2 ring-brand-orange" : ""}`}>
              <h2 className="text-[28px] text-coal-900">{t.name}</h2>
              <p className="text-body-muted">{t.who}</p>
              <p className="mt-5 text-[30px] font-extrabold"><Ph>Price</Ph></p>
              <p className="mt-4 text-[19px] font-bold text-brand-rust">{t.outcome}</p>
              <ul className="mb-8 mt-4 grid gap-2.5 text-[17px]">{t.includes.map((x) => <li key={x} className="flex gap-2.5"><Check className="mt-1 h-5 w-5 shrink-0 text-brand-rust" aria-hidden />{x}</li>)}</ul>
              <Link to={`/solutions/${t.slug}`} className={`btn mt-auto ${t.highlight ? "btn-primary" : "btn-outline"}`}>See {t.name}</Link>
            </div>
          ))}
        </div>
      </section>
      <CostSlider />
      <Comparison />
      <FaqList items={FAQ.filter((f) => /cost|agreement|doesn't work/i.test(f.q))} />
      <CtaBand title="Not sure which one fits?" sub="The free audit will tell you, with numbers." />
    </PageShell>
  );
}
