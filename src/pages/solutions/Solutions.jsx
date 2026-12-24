import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/site/CtaBand";
import WhatWeRun from "@/components/sections/WhatWeRun";
import usePageMeta from "@/hooks/usePageMeta";
import { TIERS } from "@/content/tiers";

export default function Solutions() {
  usePageMeta({ title: "Solutions — Operations Systems for Every Stage | Pro Agent VA Services", description: "Four operations systems for U.S. real estate businesses, from first deals to multi-market firms.", path: "/solutions" });
  return (
    <PageShell>
      <PageHero kicker="Solutions" title="A system for every stage of your business." sub="Start where you are today. Move up when you're ready — same team, same tools, more of the work handled." />
      <section className="bg-light py-24">
        <div className="wrap grid gap-6 md:grid-cols-2">
          {TIERS.map((t, i) => (
            <Reveal key={t.slug} delay={i * 80} className={`card flex flex-col p-8 ${t.highlight ? "ring-2 ring-brand-orange" : ""}`}>
              <p className="text-[15px] font-semibold text-brand-orange">{t.name} · {t.who}</p>
              <h2 className="mt-2 text-[30px] text-navy-900">{t.outcome}</h2>
              <p className="mt-3 text-[17px] text-body-muted">{t.summary}</p>
              <ul className="mt-5 grid gap-2.5">{t.includes.slice(0, 4).map((x) => <li key={x} className="flex gap-3 text-[16px]"><Check className="mt-1 h-4 w-4 shrink-0 text-green-600" />{x}</li>)}</ul>
              <Link to={`/solutions/${t.slug}`} className="btn btn-outline mt-auto self-start pt-0" style={{ marginTop: 28 }}>See {t.name} <ArrowRight className="h-5 w-5" /></Link>
            </Reveal>
          ))}
        </div>
      </section>
      <WhatWeRun />
      <CtaBand />
    </PageShell>
  );
}
