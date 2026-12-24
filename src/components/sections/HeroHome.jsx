import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";
import DealFlow from "../site/DealFlow";
import Dock from "../site/Dock";
import Reveal from "../site/Reveal";
import { Ph } from "../site/Ph";

const RATINGS = ["Upwork", "Fiverr", "Google"];
const STATS = [
  { value: "calls made", label: "Calls made for clients" },
  { value: "leads handled", label: "Leads worked and logged" },
  { value: "appointments", label: "Appointments set" },
];

export default function HeroHome() {
  return (
    <section className="bg-deep relative overflow-x-clip pb-20 pt-32 sm:pt-36">
      <div className="wrap relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Reveal>
            <p className="chip bg-white/10 text-white ring-1 ring-white/15">
              <span className="h-2 w-2 rounded-full bg-brand-green" /> Operations partner for U.S. real estate
            </p>
            <h1 className="h-display mt-6 !text-[40px] sm:!text-[52px] lg:!text-[58px]">
              <span className="text-gradient">We run the operations behind your real estate deals.</span>
            </h1>
            <p className="lead mt-6 max-w-xl text-soft">
              From the first call to funds in your account — leads, sellers, contracts, buyers and closing, handled by one accountable team.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/free-audit" className="btn btn-primary">Get your free audit <ArrowRight className="h-5 w-5" /></Link>
              <Link to="/results" className="btn btn-ghost">See results</Link>
            </div>
          </Reveal>
          <Reveal delay={120} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            {RATINGS.map((r) => (
              <span key={r} className="inline-flex items-center gap-2 text-[15px] font-semibold text-white">
                <span className="flex text-brand-amber">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-4 w-4 fill-current" />)}</span>
                <Ph>rating</Ph> on {r}
              </span>
            ))}
          </Reveal>
        </div>
        <div className="relative min-w-0">
          <Dock start size={150} className="absolute left-1/2 top-[34%] -translate-x-1/2 -translate-y-1/2" />
          <DealFlow interval={3000} />
        </div>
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
