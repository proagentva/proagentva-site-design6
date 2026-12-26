import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import skyline from "@/assets/brand/skyline.webp";
import skylineMobile from "@/assets/brand/skyline-mobile.webp";
import LostDealsCalculator from "./LostDealsCalculator";
import { STATS } from "@/content/proof";

export default function HeroHome() {
  return (
    <section className="bg-deep relative isolate overflow-hidden pb-9 pt-[148px]">
      <picture>
        <source media="(max-width: 767px)" srcSet={skylineMobile} />
        <img src={skyline} alt="" className="absolute inset-x-0 top-0 -z-10 h-[620px] w-full object-cover object-right-bottom opacity-45 [mask-image:linear-gradient(180deg,#000_60%,transparent)] md:h-full md:opacity-100 md:[mask-image:linear-gradient(90deg,transparent_15%,#000_60%)]" />
      </picture>
      <div className="wrap">
        <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_1fr] xl:gap-16">
          <div>
            <h1 className="text-[46px] font-extrabold leading-[1.02] tracking-[-0.045em] sm:text-[66px] lg:text-[54px] xl:text-[68px]">
              You’re not short on leads. <span className="block text-brand-orange lg:whitespace-nowrap">You’re losing them.</span>
            </h1>
            <p className="lead mt-6 max-w-[560px] text-[#DCDCD9]">Missed calls, slow callbacks and forgotten follow-ups cost you deals. We answer, qualify and follow up on every lead.</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link to="/free-audit" className="btn btn-primary min-h-[60px] px-8 text-[19px]">Get your free audit</Link>
              <Link to="/guarantee" className="inline-flex min-h-[44px] items-center gap-2 text-[17px] font-semibold hover:text-brand-amber"><ShieldCheck className="h-6 w-6 text-brand-orange" aria-hidden /> Money-back guarantee</Link>
            </div>
          </div>
          <LostDealsCalculator />
        </div>
        <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/20 pt-5 sm:grid-cols-3 lg:flex lg:justify-between">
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
