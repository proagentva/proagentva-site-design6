import { Link } from "react-router-dom";
import Dock from "../site/Dock";
import { ArrowRight, ShieldCheck } from "lucide-react";
import SectionHead from "../site/SectionHead";
import Reveal from "../site/Reveal";
import { Ph } from "../site/Ph";

export const STEPS = [
  ["Book your audit", "Pick a time. Tell us a little about your business and the tools you use."],
  ["We look at your numbers", "On a 30-minute call we go through your lead flow, follow-up and back office — and find what's leaking."],
  ["You get a written plan", "A short plan with what to fix first, what it's worth, and how we'd run it. Yours to keep, whether you work with us or not."],
];

export default function AuditSteps({ showGuarantee = true }) {
  return (
    <section className="bg-deep py-24">
      <div className="wrap">
        <div className="mb-8 hidden justify-center lg:flex"><Dock size={90} /></div>
        <SectionHead dark center kicker="How it starts" title="A free operations audit. No pitch — just your numbers." />
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 100} className="glass p-7">
              <span className="grid h-12 w-12 place-items-center rounded-full text-[18px] font-extrabold text-white" style={{ background: "linear-gradient(135deg,#FF6A00,#FFA048)" }}>{i + 1}</span>
              <h3 className="mt-5 text-[22px]">{t}</h3>
              <p className="mt-2 text-[17px] text-soft">{d}</p>
            </Reveal>
          ))}
        </ol>
        {showGuarantee && (
          <Reveal className="mt-8 grid items-center gap-6 rounded-[28px] border border-brand-green/30 bg-brand-green/10 p-8 sm:grid-cols-[auto_1fr_auto]">
            <ShieldCheck className="h-14 w-14 text-brand-green" />
            <div>
              <h3 className="text-[24px]">Our results guarantee</h3>
              <p className="mt-1.5 text-[17px] text-soft"><Ph>Guarantee terms — e.g. if we don't hit the targets we agree on in the first 30 days, you get your money back.</Ph></p>
            </div>
            <Link to="/free-audit" className="btn btn-primary">Book your audit <ArrowRight className="h-5 w-5" /></Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
