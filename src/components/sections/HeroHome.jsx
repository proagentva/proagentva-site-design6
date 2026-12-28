import { useState } from "react";
import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import skyline from "@/assets/brand/skyline.webp";
import skylineMobile from "@/assets/brand/skyline-mobile.webp";
import LostDealsCalculator, { CALC_START } from "./LostDealsCalculator";
import LeadWindows from "./LeadWindows";
import { STATS } from "@/content/proof";

export default function HeroHome() {
  const [v, setV] = useState(CALC_START);
  return (
    <section className="bg-deep relative isolate overflow-hidden pb-9 pt-[140px]">
      <picture>
        <source media="(max-width: 767px)" srcSet={skylineMobile} />
        <img src={skyline} alt="" className="absolute inset-x-0 top-0 -z-10 h-[620px] w-full object-cover object-right-bottom opacity-45 [mask-image:linear-gradient(180deg,#000_60%,transparent)] md:h-full md:opacity-100 md:[mask-image:linear-gradient(90deg,transparent_15%,#000_60%)]" />
      </picture>
      <div className="wrap">
        <div className="grid items-start gap-12 lg:grid-cols-[1.25fr_1fr] xl:gap-16">
          <div>
            <h1 className="text-[46px] font-extrabold leading-[1.02] tracking-[-0.045em] sm:text-[66px] lg:text-[54px] xl:text-[68px]">
              You’re not short on leads. <span className="block text-brand-orange lg:whitespace-nowrap">You’re losing them.</span>
            </h1>
            <p className="lead mt-5 max-w-[600px] text-[#DCDCD9]">Missed calls, slow callbacks and forgotten follow-ups cost you deals. We answer, qualify and follow up on every lead.</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link to="/free-audit" className="btn btn-primary min-h-[60px] px-8 text-[19px]">Get your free audit</Link>
              <div>
                <Link to="/guarantee" className="inline-flex items-center gap-2 text-[18px] font-semibold underline decoration-brand-orange decoration-2 underline-offset-4 hover:text-brand-amber"><ShieldCheck className="h-6 w-6 text-brand-orange" aria-hidden /> Money-back guarantee</Link>
                <Link to="/guarantee#terms" className="block w-fit py-1 pl-8 text-[13px] text-soft hover:text-white">Terms and conditions apply</Link>
              </div>
            </div>
            <LeadWindows missed={v.missed} className="mt-9 hidden lg:block" />
          </div>
          <LostDealsCalculator v={v} setV={setV} />
        </div>
        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/20 pt-5 sm:grid-cols-3 lg:flex lg:justify-between">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end">
              <dt className="text-[16px] text-soft">{s.label}</dt>
              <dd className="text-[30px] font-extrabold leading-tight tracking-[-0.035em] sm:text-[36px]">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
