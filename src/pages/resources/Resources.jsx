import { Link } from "react-router-dom";
import { Calculator, CircleHelp, Wrench } from "lucide-react";
import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import SectionHead from "@/components/site/SectionHead";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/site/CtaBand";
import { GUIDES } from "@/content/guides";
import { crumbs } from "@/lib/schema";
import usePageMeta from "@/hooks/usePageMeta";

const MORE = [
  [Calculator, "Lead loss calculator", "Estimate what missed leads cost you in a year.", "/#calculator"],
  [Wrench, "Tools we work in", "The CRMs, dialers and marketing tools our team knows.", "/tools"],
  [CircleHelp, "Common questions", "How managed services, pricing and data access work.", "/faq"],
];

export default function Resources() {
  usePageMeta({ title: "Guides and Tools for Real Estate Teams | Pro Agent VA Services", description: "Short, practical guides on qualifying seller leads, checking your follow-up and choosing software, plus a free lead loss calculator.", path: "/resources", schema: crumbs(["Resources", "/resources"]) });
  return (
    <PageShell>
      <PageHero title="Short guides you can use today." sub="Practical help for running a real estate business, with no sign-up." />
      <section className="bg-light section">
        <div className="wrap grid gap-10 md:grid-cols-3">
          <h2 className="sr-only">Guides</h2>
          {GUIDES.map((g, i) => (
            <Reveal key={g.slug} delay={i * 60} className="flex flex-col border-t-2 border-brand-orange pt-5">
              <h3 className="text-[27px] leading-tight text-coal-900"><Link to={`/resources/${g.slug}`} className="hover:underline hover:decoration-brand-orange hover:underline-offset-4">{g.title}</Link></h3>
              <p className="mt-3 text-body-muted">{g.description}</p>
              <Link to={`/resources/${g.slug}`} className="link mt-auto inline-flex min-h-[44px] items-center self-start pt-4 text-coal-900" aria-label={`Read: ${g.title}`}>Read the guide</Link>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-mist section">
        <div className="wrap">
          <SectionHead title="More to explore." />
          <ul className="mt-8 grid gap-6 md:grid-cols-3">{MORE.map(([Icon, t, d, to]) => <li key={t}><Link to={to} className="card flex h-full gap-4 p-6 transition hover:border-brand-orange"><Icon className="h-7 w-7 shrink-0 text-brand-rust" aria-hidden /><span><span className="block text-[20px] font-bold leading-tight text-coal-900">{t}</span><span className="mt-1 block text-[17px] text-body-muted">{d}</span></span></Link></li>)}</ul>
        </div>
      </section>
      <CtaBand />
    </PageShell>
  );
}
