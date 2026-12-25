import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import UsMap from "../site/UsMap";
import Dock from "../site/Dock";
import Reveal from "../site/Reveal";
import { US_STATES } from "@/content/usMap";

const CLIENT_STATES = US_STATES.filter((s) => s.a).map((s) => s.a);

// Bold, direct hero: the message does the work; the client-states map glows behind it.
export default function HeroHome() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-x-clip bg-[#060C22] pb-20 pt-32 text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_72%_45%,rgba(37,99,235,.32),transparent_70%),radial-gradient(40%_40%_at_10%_100%,rgba(255,106,0,.12),transparent_70%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-[-12%] -z-10 flex w-[85%] items-center opacity-60 sm:right-[-6%] lg:right-[-4%] lg:w-[62%] lg:opacity-100">
        <div className="map-drift relative w-full">
          <UsMap variant="hero" />
          <Dock start size={150} className="absolute left-[62%] top-[46%] -translate-x-1/2 -translate-y-1/2" />
        </div>
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,#060C22_0%,rgba(6,12,34,.92)_30%,rgba(6,12,34,.35)_55%,transparent_70%)] max-lg:bg-[linear-gradient(180deg,rgba(6,12,34,.55),rgba(6,12,34,.85))]" />
      <div className="wrap">
        <Reveal className="max-w-[880px]">
          <h1 className="text-[46px] font-extrabold uppercase leading-[0.98] tracking-[-0.035em] sm:text-[68px] lg:text-[88px]">
            You’re not short on leads.
            <span className="mt-2 block text-[#FF8A2A]">You’re losing them.</span>
          </h1>
          <p className="mt-8 max-w-[560px] text-[19px] leading-relaxed text-soft sm:text-[21px]">
            Missed calls, slow callbacks and forgotten follow-ups kill most deals. We answer, qualify and work every lead — all the way to closing.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link to="/free-audit" className="btn btn-primary min-h-[60px] px-8 text-[17px] uppercase tracking-wide">
              See if we’re a fit <ArrowRight className="h-5 w-5" />
            </Link>
            <span className="text-[14px] font-semibold uppercase tracking-[0.12em] text-[#9FB3DD]">30 minutes · not a pitch · just your numbers</span>
          </div>
          <p className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-2 text-[15px] text-soft">
            <span className="h-2.5 w-2.5 rounded-full bg-brand-orange" aria-hidden />
            Working with investor teams in {CLIENT_STATES.length} states:
            <span className="font-semibold text-white">{CLIENT_STATES.join(" · ")}</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
