import { Link } from "react-router-dom";
import Dock from "../site/Dock";
import { ArrowRight } from "lucide-react";
import SectionHead from "../site/SectionHead";
import Reveal from "../site/Reveal";
import { Ph, PhBlock } from "../site/Ph";

export const CASES = [
  { client: "Client name", type: "Wholesaler · market", metric: "result number", metricLabel: "what the number measures", line: "One sentence on what changed for this client." },
  { client: "Client name", type: "Home buyer · market", metric: "result number", metricLabel: "what the number measures", line: "One sentence on what changed for this client." },
  { client: "Client name", type: "Investor · market", metric: "result number", metricLabel: "what the number measures", line: "One sentence on what changed for this client." },
];

export function CaseCard({ c, i }) {
  return (
    <Reveal delay={i * 100} className="card group flex flex-col overflow-hidden p-0">
      <PhBlock label="Screenshot of the client's dashboard, CRM or campaign" className="m-3 h-52 rounded-2xl" />
      <div className="flex flex-1 flex-col p-6 pt-3">
        <p className="text-[48px] font-extrabold leading-none text-navy-900"><Ph>{c.metric}</Ph></p>
        <p className="mt-2 text-[16px] font-semibold text-body-muted"><Ph>{c.metricLabel}</Ph></p>
        <p className="mt-5 text-[17px]"><Ph>{c.line}</Ph></p>
        <div className="mt-auto flex items-center justify-between pt-6">
          <span className="text-[15px] font-semibold text-navy-900"><Ph>{c.client}</Ph> <span className="block font-normal text-body-muted"><Ph>{c.type}</Ph></span></span>
          <Link to="/results/case-study" className="grid h-11 w-11 place-items-center rounded-full bg-mist-100 text-navy-800 transition group-hover:bg-brand-orange group-hover:text-white" aria-label="Read the case study"><ArrowRight className="h-5 w-5" /></Link>
        </div>
      </div>
    </Reveal>
  );
}

export default function ResultsCards() {
  return (
    <section className="bg-mist py-24">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHead kicker="Results" title="Real clients. Real numbers." sub="Every number here comes from a client's own CRM, dialer or ad account." />
          <Reveal className="flex items-center gap-6"><Dock size={84} className="hidden lg:block" /><Link to="/results" className="btn btn-outline">All results <ArrowRight className="h-5 w-5" /></Link></Reveal>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">{CASES.map((c, i) => <CaseCard key={i} c={c} i={i} />)}</div>
      </div>
    </section>
  );
}
