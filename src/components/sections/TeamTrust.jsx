import { Clock3, FileLock2, Headphones, KeyRound, Play } from "lucide-react";
import SectionHead from "../site/SectionHead";
import Reveal from "../site/Reveal";
import { Ph, PhBlock } from "../site/Ph";
import saif from "@/assets/team/saif-headshot.webp";

const QA = [
  ["Hired and tested", "Every team member passes a skills and English test before training."],
  ["Trained on real estate", "Scripts, objections and tools for your exact business — before they touch a lead."],
  ["Calls reviewed weekly", "Recorded calls are scored against your script, every week."],
  ["Reported to you", "A weekly report with the numbers, and one person accountable for them."],
];
const TRUST = [
  { Icon: FileLock2, t: "NDA for every team member" },
  { Icon: KeyRound, t: "Access only to what the work needs" },
  { Icon: Clock3, t: "Works your U.S. business hours" },
  { Icon: Headphones, t: "Every call recorded and reviewed" },
];

export default function TeamTrust() {
  return (
    <section className="bg-light py-24">
      <div className="wrap">
        <SectionHead kicker="The team" title="Real people you can meet — and hold accountable." />
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          <Reveal className="card grid overflow-hidden p-0 sm:grid-cols-[0.9fr_1.1fr]">
            <div className="relative min-h-[300px]" style={{ background: "linear-gradient(160deg,#0F1D4A,#1E3A8A)" }}>
              <img src={saif} alt="Saif Shah, founder of Pro Agent VA Services" className="absolute inset-0 h-full w-full object-cover object-top" loading="lazy" />
              <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-black/80 to-transparent p-5 text-white">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-brand-orange"><Play className="ml-0.5 h-5 w-5 fill-current" /></span>
                <span className="text-[15px] font-semibold"><span className="ph ph-dark">Founder video — 60 seconds</span></span>
              </div>
            </div>
            <div className="p-7">
              <p className="text-[15px] font-semibold text-brand-orange">From the founder</p>
              <p className="mt-3 text-[20px] font-bold leading-snug text-navy-900"><Ph>A short, personal note from Saif on why ProAgent VA exists and what clients can count on.</Ph></p>
              <p className="mt-5 text-[16px] font-semibold text-navy-900">Saif Shah <span className="block font-normal text-body-muted">Founder & CEO</span></p>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 gap-4">
            {[0, 1, 2, 3].map((i) => <PhBlock key={i} label={`Team member photo, name and role`} className="min-h-[150px]" />)}
          </div>
        </div>
        <div className="mt-16 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <h3 className="text-[26px] text-navy-900">How we keep quality high</h3>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              {QA.map(([t, d], i) => (
                <li key={t} className="card p-6">
                  <span className="grid h-10 w-10 place-items-center rounded-full text-[16px] font-bold text-white" style={{ background: "linear-gradient(135deg,#2563EB,#5BB8F5)" }}>{i + 1}</span>
                  <p className="mt-4 text-[19px] font-bold text-navy-900">{t}</p>
                  <p className="mt-1.5 text-[16px] text-body-muted">{d}</p>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal delay={100} className="bg-deep-alt rounded-[28px] p-8">
            <h3 className="text-[26px]">Your data, protected</h3>
            <ul className="mt-6 grid gap-4">
              {TRUST.map(({ Icon, t }) => (
                <li key={t} className="flex items-center gap-4 text-[17px]">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10"><Icon className="h-5 w-5 text-brand-amber" /></span>{t}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[14px] text-soft"><Ph>Confirm each point before launch</Ph></p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
