import PageShell from "@/components/site/PageShell";
import FloatingLogo from "@/components/site/FloatingLogo";
import AuditForm from "@/components/site/AuditForm";
import Reveal from "@/components/site/Reveal";
import ContactBlock from "@/components/site/ContactBlock";
import usePageMeta from "@/hooks/usePageMeta";
import HeroHome from "@/components/sections/HeroHome";
import LogoWall from "@/components/sections/LogoWall";
import StatementReveal from "@/components/sections/StatementReveal";
import DealCompare from "@/components/site/DealCompare";
import HumanAI from "@/components/sections/HumanAI";
import ResultsCards from "@/components/sections/ResultsCards";
import TierPicker from "@/components/sections/TierPicker";
import WhatWeRun from "@/components/sections/WhatWeRun";
import AppsOrbit from "@/components/sections/AppsOrbit";
import CostSlider from "@/components/sections/CostSlider";
import Comparison from "@/components/sections/Comparison";
import Reviews from "@/components/sections/Reviews";
import TeamTrust from "@/components/sections/TeamTrust";
import AuditSteps from "@/components/sections/AuditSteps";
import FaqList from "@/components/sections/FaqList";

export default function Home() {
  usePageMeta({
    title: "Pro Agent VA Services — We Run the Operations Behind Your Real Estate Deals",
    description: "Lead follow-up, acquisitions, marketing, back office and custom tools for U.S. real estate investors, wholesalers and agents — one accountable team, measured on results.",
    path: "",
  });
  return (
    <PageShell>
      <FloatingLogo />
      <HeroHome />
      <LogoWall />
      <StatementReveal />
      <section id="story-title" data-float-hide className="bg-deep-alt">
        <DealCompare nextId="after-story" />
        <p className="wrap pb-12 pt-2 text-center text-[14px] text-soft">
          Example deal. The $15,000 is an illustrative assignment fee (buyer price $185,000 less the $170,000 seller contract), before expenses. Actual results vary.
        </p>
      </section>
      <div id="after-story" tabIndex={-1} />
      <HumanAI />
      <ResultsCards />
      <TierPicker />
      <WhatWeRun />
      <AppsOrbit />
      <CostSlider />
      <Comparison />
      <Reviews />
      <TeamTrust />
      <AuditSteps />
      <section id="audit" className="bg-light py-24">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="mb-3 text-[16px] font-semibold text-brand-orange">Free operations audit</p>
            <h2 className="h-section text-navy-900">See where your deals are leaking.</h2>
            <p className="lead mt-5 text-body-muted">30 minutes, your numbers, a written plan you keep — whether you work with us or not.</p>
          </Reveal>
          <Reveal delay={100}><AuditForm id="home-audit" /></Reveal>
        </div>
      </section>
      <FaqList />
      <ContactBlock />
    </PageShell>
  );
}
