import PageShell from "@/components/site/PageShell";
import ContactBlock from "@/components/site/ContactBlock";
import usePageMeta from "@/hooks/usePageMeta";
import HeroHome from "@/components/sections/HeroHome";
import LogoWall from "@/components/sections/LogoWall";
import StatementReveal from "@/components/sections/StatementReveal";
import LeadStory from "@/components/sections/LeadStory";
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
      <HeroHome />
      <LogoWall />
      <StatementReveal />
      <LeadStory />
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
      <FaqList />
      <ContactBlock />
    </PageShell>
  );
}
