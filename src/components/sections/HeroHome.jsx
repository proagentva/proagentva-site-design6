import { Star } from "lucide-react";
import AuditForm from "../site/AuditForm";
import Reveal from "../site/Reveal";
import { Ph } from "../site/Ph";

const RATINGS = [
  { name: "Upwork", score: "rating" },
  { name: "Fiverr", score: "rating" },
  { name: "Google", score: "rating" },
];
const STATS = [
  { value: "calls made", label: "Calls made for clients" },
  { value: "leads handled", label: "Leads worked and logged" },
  { value: "appointments", label: "Appointments set" },
];

export default function HeroHome() {
  return (
    <section className="bg-deep relative overflow-hidden pb-20 pt-36 sm:pt-40">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-20 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(91,184,245,.25),transparent_65%)] blur-2xl" />
      <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <Reveal>
            <p className="chip bg-white/10 text-white ring-1 ring-white/15">
              <span className="h-2 w-2 rounded-full bg-brand-green" /> Operations partner for U.S. real estate
            </p>
            <h1 className="h-display mt-6">
              <span className="text-gradient">We run the operations behind your real estate deals.</span>
            </h1>
            <p className="lead mt-6 max-w-xl text-soft">
              Lead follow-up, acquisitions, marketing and back office — handled by one accountable team, measured on results, not hours.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            {RATINGS.map((r) => (
              <span key={r.name} className="inline-flex items-center gap-2 text-[15px] font-semibold text-white">
                <span className="flex text-brand-amber">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-4 w-4 fill-current" />)}</span>
                <Ph>{r.score}</Ph> on {r.name}
              </span>
            ))}
          </Reveal>
        </div>
        <Reveal delay={150} className="lg:pl-6">
          <AuditForm compact id="hero-audit" />
        </Reveal>
      </div>
      <div className="wrap relative mt-16">
        <Reveal className="glass grid divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {STATS.map((s) => (
            <div key={s.label} className="px-6 py-6 sm:px-8">
              <p className="text-[34px] font-extrabold leading-none text-white"><Ph>{s.value}</Ph></p>
              <p className="mt-2 text-[16px] text-soft">{s.label}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
