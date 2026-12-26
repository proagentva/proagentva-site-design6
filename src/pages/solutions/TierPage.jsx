import { Link } from "react-router-dom";
import { Check, X } from "lucide-react";
import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import SectionHead from "@/components/site/SectionHead";
import CtaBand from "@/components/site/CtaBand";
import usePageMeta from "@/hooks/usePageMeta";
import { TIERS, tierBySlug } from "@/content/tiers";

// One layout for all four systems.
export default function TierPage({ slug }) {
  const t = tierBySlug(slug);
  usePageMeta({ title: `${t.name}: ${t.outcome.replace(/\.$/, "")} | Pro Agent VA Services`, description: t.summary, path: `/solutions/${slug}` });
  return (
    <PageShell>
      <PageHero title={t.outcome} sub={t.summary}>
        <div className="mt-8 flex flex-wrap gap-3"><Link to="/free-audit" className="btn btn-primary">Get your free audit</Link><Link to="/pricing" className="btn btn-ghost">Compare systems</Link></div>
      </PageHero>
      <section className="bg-light py-20">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div><h2 className="text-[30px] leading-tight text-coal-900">{t.name} is for you if</h2><ul className="mt-6 grid gap-4">{t.problems.map((p) => <li key={p} className="flex gap-3 border-t border-mist-200 pt-4 text-[20px]"><X className="mt-1 h-6 w-6 shrink-0 text-red-700" aria-hidden />{p}</li>)}</ul></div>
          <div><h2 className="text-[30px] leading-tight text-coal-900">What you get</h2><ul className="mt-6 grid gap-4">{t.includes.map((p) => <li key={p} className="flex gap-3 border-t border-mist-200 pt-4 text-[20px]"><Check className="mt-1 h-6 w-6 shrink-0 text-green-700" aria-hidden />{p}</li>)}</ul></div>
        </div>
      </section>
      <section className="bg-mist py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHead title="The apps we’ll use" sub="Already use something else? We'll work in yours." />
          <dl>{t.setup.map(([k, d]) => <div key={k} className="grid gap-x-6 border-t border-[#CFCFCB] py-4 sm:grid-cols-[200px_1fr]"><dt className="font-bold text-coal-900">{k}</dt><dd className="text-[19px] text-body-muted">{d}</dd></div>)}</dl>
        </div>
      </section>
      <section className="bg-light py-20">
        <div className="wrap"><h2 className="text-[30px] text-coal-900">Other systems</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">{TIERS.filter((x) => x.slug !== slug).map((o) => <Link key={o.slug} to={`/solutions/${o.slug}`} className="card p-6 transition hover:border-coal-900"><p className="text-[22px] font-bold text-coal-900">{o.name}</p><p className="mt-1 text-body-muted">{o.who}</p></Link>)}</div>
        </div>
      </section>
      <CtaBand />
    </PageShell>
  );
}
