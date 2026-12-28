import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import SectionHead from "@/components/site/SectionHead";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/site/CtaBand";
import FaqList from "@/components/sections/FaqList";
import { CaseGrid } from "@/components/sections/Results";
import { CASES } from "@/content/proof";
import { FAQ } from "@/content/faq";
import { SERVICES, serviceBySlug } from "@/content/services";
import { CTA } from "@/lib/contact";
import { crumbs } from "@/lib/schema";
import usePageMeta from "@/hooks/usePageMeta";

// Shared layout for the three service pages. `children` is the section that
// only that service has. Copy lives in src/content/services.js.
export default function ServicePage({ slug, cta, children }) {
  const s = serviceBySlug(slug);
  usePageMeta({ ...s.meta, path: `/services/${slug}`, schema: crumbs(["Services", "/services"], [s.name, `/services/${slug}`]) });
  const cases = s.cases.map((c) => CASES.find((x) => x.slug === c));
  const others = SERVICES.filter((x) => x.slug !== slug);
  return (
    <PageShell>
      <PageHero title={s.title} sub={s.intro}>
        <Link to="/free-audit" className="btn btn-primary mt-9">{CTA}</Link>
      </PageHero>
      <section className="bg-light section">
        <div className="wrap">
          <SectionHead title={`What ${s.name} covers.`} />
          <div className="mt-10 grid gap-x-12 gap-y-12 md:grid-cols-2">
            {s.groups.map((g) => (
              <Reveal key={g.title} className="border-t-2 border-coal-900 pt-5">
                <h3 className="text-[27px] leading-tight text-coal-900">{g.title}</h3>
                <p className="mt-2 text-body-muted">{g.text}</p>
                <ul className="mt-5 grid gap-2.5">{g.items.map((x) => <li key={x} className="flex gap-3 leading-snug text-coal-900"><Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-rust" aria-hidden />{x}</li>)}</ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      {children}
      <section className="bg-mist section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <SectionHead title="What we measure." sub="We agree on the numbers before we start, then report on them." />
          <Reveal as="ul" className="grid gap-x-10 sm:grid-cols-2">{s.measures.map((m) => <li key={m} className="flex min-h-[76px] items-center border-t border-[#D3D3CF] py-4 text-[21px] font-bold leading-tight tracking-[-0.02em] text-coal-900">{m}</li>)}</Reveal>
        </div>
      </section>
      {cases.length > 0 && (
        <section className="bg-light section"><div className="wrap"><SectionHead title="What it did for clients." /><div className="mt-10"><CaseGrid cases={cases} /></div></div></section>
      )}
      <section className="bg-deep-alt section">
        <div className="wrap grid gap-10 md:grid-cols-2">
          {others.map((o) => (
            <Link key={o.slug} to={`/services/${o.slug}`} className="group flex items-start gap-5 rounded-2xl">
              <span className="icon-tile"><o.Icon className="h-6 w-6" aria-hidden /></span>
              <span><span className="block text-[27px] font-extrabold leading-tight tracking-[-0.03em] group-hover:underline group-hover:decoration-brand-orange group-hover:underline-offset-4">Add {o.name}</span><span className="mt-1.5 block text-soft">{o.outcome}</span></span>
            </Link>
          ))}
        </div>
      </section>
      <FaqList items={s.faq.map((q) => FAQ.find((f) => f.q === q))} more />
      <CtaBand {...cta} />
    </PageShell>
  );
}
