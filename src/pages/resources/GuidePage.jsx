import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import { GUIDES } from "@/content/guides";
import { crumbs } from "@/lib/schema";
import usePageMeta from "@/hooks/usePageMeta";

export default function GuidePage({ slug }) {
  const g = GUIDES.find((x) => x.slug === slug);
  usePageMeta({ title: `${g.title} | Pro Agent VA Services`, description: g.description, path: `/resources/${slug}`, schema: crumbs(["Resources", "/resources"], [g.title, `/resources/${slug}`]) });
  return (
    <PageShell>
      <PageHero title={g.title} sub={g.description} crumb={["All resources", "/resources"]} />
      <article className="bg-light section">
        <div className="wrap"><div className="mx-auto max-w-[720px]">
          <p className="lead text-coal-900">{g.intro}</p>
          {g.sections.map(([t, paras, list]) => (
            <section key={t} className="mt-11">
              <h2 className="text-[28px] leading-tight text-coal-900">{t}</h2>
              {paras.map((p) => <p key={p} className="mt-3 text-[19px] leading-relaxed">{p}</p>)}
              {list && <ul className="mt-5 grid gap-3">{list.map((x) => <li key={x} className="flex gap-3 text-[19px] leading-snug text-coal-900"><Check className="mt-1 h-5 w-5 shrink-0 text-brand-rust" aria-hidden />{x}</li>)}</ul>}
            </section>
          ))}
          <div className="mt-14 border-t border-mist-200 pt-6">
            <p className="font-bold text-coal-900">Keep reading</p>
            <ul className="mt-2 grid gap-1">{GUIDES.filter((x) => x.slug !== slug).map((x) => <li key={x.slug}><Link to={`/resources/${x.slug}`} className="link inline-flex min-h-[44px] items-center text-coal-900">{x.title}</Link></li>)}</ul>
          </div>
        </div></div>
      </article>
      <CtaBand title="Want a second pair of eyes on it?" />
    </PageShell>
  );
}
