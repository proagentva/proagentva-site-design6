import { Link } from "react-router-dom";
import SectionHead from "../site/SectionHead";
import Reveal from "../site/Reveal";
import { CASES } from "@/content/proof";

export function CaseCard({ c, delay = 0 }) {
  return (
    <Reveal delay={delay} className="card flex flex-col p-7 sm:p-9">
      <p className="text-[17px] text-body-muted"><span className="font-bold text-coal-900">{c.client}</span><br />{c.type}</p>
      <p className="mt-8 text-[18px] text-body-muted">{c.from} became</p>
      <p className="mt-1 text-[64px] font-extrabold leading-none tracking-[-0.05em] text-brand-rust sm:text-[88px]">{c.metric}</p>
      <p className="mt-2 text-[22px] font-bold text-coal-900">{c.metricLabel}</p>
      <p className="mt-5 text-body-muted">{c.line}</p>
      <Link to={`/results/${c.slug}`} className="link mt-auto inline-flex min-h-[44px] items-center self-start pt-6 text-coal-900">Read the case study</Link>
    </Reveal>
  );
}

export default function Results() {
  return (
    <section className="bg-mist py-20 sm:py-24">
      <div className="wrap">
        <SectionHead title="What changed for our clients." />
        <div className="mt-10 grid gap-6 md:grid-cols-2">{CASES.map((c, i) => <CaseCard key={c.slug} c={c} delay={i * 80} />)}</div>
        <p className="mt-6 text-[16px] text-body-muted">Results vary by market, budget and team.</p>
      </div>
    </section>
  );
}
