import { Bot, UserRound, ShieldCheck } from "lucide-react";
import Dock from "../site/Dock";
import SectionHead from "../site/SectionHead";
import Reveal from "../site/Reveal";

const AI = ["Instant text-back on every new lead", "Call notes turned into CRM records", "Follow-up schedules that never slip", "Lead scoring and list clean-up", "Reports built automatically"];
const HUMAN = ["Live calls with sellers and buyers", "Qualifying with judgment, not a script bot", "Checking every record AI creates", "Handling the tricky conversations", "Owning the numbers — and answering for them"];

export default function HumanAI() {
  return (
    <section className="bg-light py-24">
      <div className="wrap">
        <SectionHead center kicker="Human + AI" title="AI does the speed. People do the judgment." sub="AI handles the repetitive, time-critical work so nothing slips. Trained people handle every conversation and every decision — and stay accountable for the result." />
        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-[1fr_auto_1fr]">
          <Reveal className="card p-8">
            <span className="grid h-14 w-14 place-items-center rounded-2xl text-white" style={{ background: "linear-gradient(135deg,#2563EB,#5BB8F5)" }}><Bot className="h-7 w-7" /></span>
            <h3 className="mt-5 text-[24px] text-navy-900">What AI handles</h3>
            <ul className="mt-4 grid gap-3">{AI.map((x) => <li key={x} className="flex gap-3 text-[17px]"><span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-brand-blue" />{x}</li>)}</ul>
          </Reveal>
          <Reveal delay={100} className="flex items-center justify-center">
            <div className="rounded-3xl px-6 py-8 text-center text-white shadow-xl lg:w-[220px]" style={{ background: "linear-gradient(160deg,#0F1D4A,#1E3A8A)" }}>
              <ShieldCheck className="mx-auto h-9 w-9 text-brand-amber lg:hidden" />
              <Dock size={64} className="mx-auto hidden lg:block" />
              <p className="mt-3 text-[20px] font-bold leading-snug">You get speed and judgment.</p>
              <p className="mt-2 text-[15px] text-soft">One team, one point of contact.</p>
            </div>
          </Reveal>
          <Reveal delay={200} className="card p-8">
            <span className="grid h-14 w-14 place-items-center rounded-2xl text-white" style={{ background: "linear-gradient(135deg,#FF6A00,#FFA048)" }}><UserRound className="h-7 w-7" /></span>
            <h3 className="mt-5 text-[24px] text-navy-900">What people handle</h3>
            <ul className="mt-4 grid gap-3">{HUMAN.map((x) => <li key={x} className="flex gap-3 text-[17px]"><span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-brand-orange" />{x}</li>)}</ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
