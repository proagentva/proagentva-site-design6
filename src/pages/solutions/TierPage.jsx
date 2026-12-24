import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import SectionHead from "@/components/site/SectionHead";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/site/CtaBand";
import { Ph, PhBlock } from "@/components/site/Ph";
import AppsOrbit from "@/components/sections/AppsOrbit";
import usePageMeta from "@/hooks/usePageMeta";
import { TIERS, tierBySlug } from "@/content/tiers";

// One template for all four tier pages.
export default function TierPage({ slug }) {
  const t = tierBySlug(slug);
  usePageMeta({ title: `${t.name} — ${t.outcome.replace(/\.$/, "")} | Pro Agent VA Services`, description: t.summary, path: `/solutions/${slug}` });
  const others = TIERS.filter((x) => x.slug !== slug);
  return (
    <PageShell>
      <PageHero kicker={`${t.name} · ${t.who}`} title={t.outcome} sub={t.summary}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/free-audit" className="btn btn-primary">Get your free audit <ArrowRight className="h-5 w-5" /></Link>
          <Link to="/pricing" className="btn btn-ghost">See pricing</Link>
        </div>
      </PageHero>
      <section className="bg-light py-24">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHead kicker="Who it's for" title={t.whoLong} />
            <Reveal className="mt-6 grid gap-3">
              {["Problem this tier solves", "Second problem", "Third problem"].map((p) => (
                <p key={p} className="card p-5 text-[17px]"><Ph>{p}</Ph></p>
              ))}
            </Reveal>
          </div>
          <Reveal className="card p-8">
            <h2 className="text-[26px] text-navy-900">What's included</h2>
            <ul className="mt-6 grid gap-3.5">
              {t.includes.map((x) => <li key={x} className="flex gap-3 text-[17px]"><Check className="mt-1 h-5 w-5 shrink-0 text-green-600" />{x}</li>)}
            </ul>
            <div className="mt-8 rounded-2xl bg-mist-100 p-5">
              <p className="text-[15px] font-semibold text-body-muted">Starting at</p>
              <p className="mt-1 text-[30px] font-extrabold text-navy-900"><Ph>price / month</Ph></p>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="bg-mist py-24">
        <div className="wrap">
          <SectionHead center kicker="What you can expect" title="The numbers we'll measure together." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {["Lead response time", "Contacts and appointments", "Deals and revenue"].map((m, i) => (
              <Reveal key={m} delay={i * 80} className="card p-7 text-center">
                <p className="text-[42px] font-extrabold text-navy-900"><Ph>target</Ph></p>
                <p className="mt-2 text-[17px] font-semibold text-body-muted">{m}</p>
              </Reveal>
            ))}
          </div>
          <PhBlock label={`Case study from a ${t.name} client`} className="mt-6 min-h-[200px]" />
        </div>
      </section>
      <AppsOrbit />
      <section className="bg-light py-20">
        <div className="wrap">
          <h2 className="text-[28px] text-navy-900">Other systems</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} to={`/solutions/${o.slug}`} className="card group p-6 transition hover:-translate-y-1">
                <p className="text-[15px] font-semibold text-brand-orange">{o.name} · {o.who}</p>
                <p className="mt-2 text-[21px] font-bold text-navy-900">{o.outcome}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-[16px] font-semibold text-navy-800">Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </PageShell>
  );
}
