import { Link } from "react-router-dom";
import skyline from "@/assets/brand/skyline.webp";
import skylineMobile from "@/assets/brand/skyline-mobile.webp";
import LeadStreet from "./LeadStreet";
import { CTA } from "@/lib/contact";

export default function HeroHome() {
  return (
    <section className="bg-deep relative isolate overflow-hidden pb-14 pt-[146px] sm:pb-16 lg:pt-[158px]">
      <picture>
        <source media="(max-width: 767px)" srcSet={skylineMobile} />
        <img src={skyline} alt="" width="1600" height="900" className="absolute inset-0 -z-10 h-full w-full object-cover object-right-bottom opacity-25 [mask-image:linear-gradient(90deg,transparent_25%,#000)]" />
      </picture>
      <div className="wrap grid items-center gap-10 lg:grid-cols-[1.12fr_1fr] lg:gap-12">
        <div>
          <h1 className="text-[clamp(35px,10.1vw,48px)] font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-[62px] lg:text-[54px] xl:text-[66px]">
            You’re not short on leads. <span className="block text-brand-orange">You’re losing them.</span>
          </h1>
          <p className="lead mt-6 max-w-[580px] text-[#DCDCD9]">From lead response and follow-up to marketing, automation and custom business systems, we manage the processes that help real estate businesses run efficiently and grow.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/free-audit" className="btn btn-primary min-h-[60px] px-7 text-[18px]">{CTA}</Link>
            <Link to="/#how-it-works" className="btn btn-ghost min-h-[60px] px-7 text-[18px]">See how we work</Link>
          </div>
          <p className="mt-8 max-w-[520px] border-l-[3px] border-brand-orange pl-4 text-[17px] leading-snug text-soft"><span className="font-bold text-white">160 seller leads a month</span> for Executive Pro Home Buyers, from 3 cold callers. <Link to="/results/executive-pro-home-buyers" className="link whitespace-nowrap text-white">See how</Link></p>
        </div>
        <LeadStreet className="mx-auto w-full max-w-[600px]" />
      </div>
    </section>
  );
}
