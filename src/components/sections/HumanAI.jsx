import { Check } from "lucide-react";
import SectionHead from "../site/SectionHead";
import Reveal from "../site/Reveal";

const QUEUE = [
  ["A", "Needs to move in 30 days", "Call now"],
  ["B", "Inherited, open to offers", "Call today"],
  ["C", "Just curious about price", "Follow up in 2 weeks"],
];
const HUMAN = ["Call and talk to every seller", "Ask the right questions and listen", "Check what AI wrote before it's saved", "Answer to you for the numbers"];

export default function HumanAI() {
  return (
    <section className="bg-light py-20 sm:py-24">
      <div className="wrap">
        <SectionHead title="AI finds the next call. Our people make it." sub="AI does the fast, repetitive work. Trained people do the talking and own the result." />
        <Reveal className="mt-10 grid overflow-hidden rounded-2xl border border-mist-200 lg:grid-cols-2">
          <div className="bg-mist-50 p-7 sm:p-10">
            <h3 className="text-[26px] text-coal-900">What AI does</h3>
            <p className="mt-1 text-body-muted">Replies in seconds, updates the CRM and puts the best leads first.</p>
            <div className="mt-6 grid gap-2.5">
              {QUEUE.map(([g, t, a]) => (
                <div key={g} className="flex items-center gap-4 rounded-xl border border-mist-200 bg-white p-3.5">
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg font-bold ${g === "A" ? "bg-brand-orange text-[#180800]" : "bg-mist-100 text-coal-900"}`}>{g}</span>
                  <span className="min-w-0 flex-1 text-[17px] font-semibold leading-snug text-coal-900">{t}<span className="block text-[16px] font-normal text-body-muted">{a}</span></span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[15px] text-body-muted">Example lead list</p>
          </div>
          <div className="bg-deep-alt p-7 sm:p-10">
            <h3 className="text-[26px]">What our people do</h3>
            <ul className="mt-6 grid gap-4">{HUMAN.map((x) => <li key={x} className="flex gap-3 text-[19px]"><Check className="mt-1 h-6 w-6 shrink-0 text-brand-orange" aria-hidden />{x}</li>)}</ul>
            <p className="mt-9 border-t border-white/20 pt-6"><span className="block text-[44px] font-extrabold leading-none tracking-[-0.04em]">400K+</span><span className="mt-1.5 block text-soft">calls made in U.S. real estate</span></p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
