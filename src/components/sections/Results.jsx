import { Link } from "react-router-dom";
import { Headset } from "lucide-react";
import SectionHead from "../site/SectionHead";
import Reveal from "../site/Reveal";
import { CASES } from "@/content/proof";

// 160 leads as 160 dots, one row block per caller.
function CallerDots({ callers, leads }) {
  const per = Array.from({ length: callers }, (_, i) => Math.floor(leads / callers) + (i < leads % callers ? 1 : 0));
  return (
    <div className="grid gap-3" role="img" aria-label={`${leads} leads a month, split across ${callers} callers`}>
      {per.map((n, c) => (
        <div key={c} className="flex items-center gap-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-coal-900 text-white"><Headset className="h-5 w-5" aria-hidden /></span>
          <span className="flex flex-1 flex-wrap gap-[5px]">{Array.from({ length: n }, (_, i) => <i key={i} className="leaddot" style={{ "--d": `${200 + i * 22 + c * 120}ms` }} />)}</span>
        </div>
      ))}
    </div>
  );
}

function GrowBars({ bars }) {
  const max = Math.max(...bars.map((b) => b[1]));
  return (
    <div className="grid gap-4">
      {bars.map(([label, n, text], i) => (
        <div key={label}>
          <p className="flex justify-between text-[17px] font-semibold text-coal-900"><span>{label}</span><span>{text}</span></p>
          <div className="mt-1.5 h-9 overflow-hidden rounded-lg bg-mist-100"><div className={`growbar h-full rounded-lg ${i ? "bg-gradient-to-r from-brand-orange to-[#FF9C66]" : "bg-coal-800"}`} style={{ width: `${(n / max) * 100}%`, "--d": `${i * 350}ms` }} /></div>
        </div>
      ))}
    </div>
  );
}

export function CaseCard({ c, delay = 0 }) {
  return (
    <Reveal delay={delay} className="card flex flex-col overflow-hidden">
      <div className="flex flex-1 flex-col p-7 sm:p-9">
        <p className="flex flex-wrap items-center justify-between gap-3 text-[18px]"><span className="font-bold text-coal-900">{c.client}</span><span className="rounded-lg bg-[#FFF1EA] px-3 py-1 text-[16px] font-semibold text-brand-rust">{c.type}</span></p>
        <p className="mt-6 text-[18px] text-body-muted">{c.lead}</p>
        <p className="mt-1 text-[64px] font-extrabold leading-none tracking-[-0.05em] text-brand-rust sm:text-[76px]">{c.metric}</p>
        <p className="mt-2 text-[22px] font-bold text-coal-900">{c.metricLabel}</p>
        <div className="mt-7">{c.chart.kind === "callers" ? <CallerDots {...c.chart} /> : <GrowBars {...c.chart} />}</div>
        <p className="mt-6 text-body-muted">{c.line}</p>
        <Link to={`/results/${c.slug}`} className="link mt-auto inline-flex min-h-[44px] items-center self-start pt-6 text-coal-900">Read the case study</Link>
      </div>
    </Reveal>
  );
}

// Compact card for case studies told in the client's own words.
export function CaseRow({ c }) {
  return (
    <Reveal className="flex flex-col border-t-2 border-coal-900 pt-5">
      <p className="text-[16px] font-semibold text-brand-rust">{c.type}</p>
      <h3 className="mt-1.5 text-[24px] leading-tight text-coal-900">{c.title}</h3>
      <p className="mt-2 text-body-muted">{c.line}</p>
      <Link to={`/results/${c.slug}`} className="link mt-3 inline-flex min-h-[44px] items-center self-start text-coal-900">Read {c.client.split(" ")[0]}'s case study</Link>
    </Reveal>
  );
}

export function CaseGrid({ cases = CASES }) {
  const big = cases.filter((c) => c.metric);
  const small = cases.filter((c) => !c.metric);
  const note = <p className="mt-9 text-[16px] text-body-muted">These are specific client results. Yours will depend on your market, budget and team.</p>;
  if (big.length === 1 && small.length === 1) return <><div className="grid items-center gap-10 md:grid-cols-2 lg:gap-16"><CaseCard c={big[0]} /><CaseRow c={small[0]} /></div>{note}</>;
  return (
    <>
      {big.length > 0 && <div className="grid gap-6 md:grid-cols-2">{big.map((c, i) => <CaseCard key={c.slug} c={c} delay={i * 80} />)}</div>}
      {small.length > 0 && <div className={`grid gap-10 md:grid-cols-2 ${big.length ? "mt-12" : ""}`}>{small.map((c) => <CaseRow key={c.slug} c={c} />)}</div>}
      {note}
    </>
  );
}

export default function Results() {
  return (
    <section className="bg-light section">
      <div className="wrap">
        <SectionHead title="What changed for our clients." />
        <div className="mt-10"><CaseGrid /></div>
      </div>
    </section>
  );
}
