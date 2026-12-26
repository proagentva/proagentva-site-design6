import PageShell from "@/components/site/PageShell";
import DealCompare from "@/components/site/DealCompare";
import usePageMeta from "@/hooks/usePageMeta";
import HeroHome from "@/components/sections/HeroHome";
import ClientsMap from "@/components/sections/ClientsMap";
import SampleCall from "@/components/sections/SampleCall";
import Results from "@/components/sections/Results";
import Reviews from "@/components/sections/Reviews";
import WhatWeRun from "@/components/sections/WhatWeRun";
import HumanAI from "@/components/sections/HumanAI";
import AppsOrbit from "@/components/sections/AppsOrbit";
import TeamTrust from "@/components/sections/TeamTrust";
import FaqList from "@/components/sections/FaqList";
import AuditSection from "@/components/sections/AuditSection";

export default function Home() {
  usePageMeta({
    title: "Real Estate Operations, Marketing & AI Support | Pro Agent VA Services",
    description: "You're not short on leads. You're losing them. One accountable team answers, qualifies and follows up on every lead for U.S. real estate businesses.",
    path: "",
  });
  return (
    <PageShell>
      <HeroHome />
      <ClientsMap />
      <section className="bg-deep-alt">
        <DealCompare nextId="after-story" />
        <p className="wrap pb-10 text-center text-[15px] text-soft">Example deal. The $15,000 is an illustrative assignment fee before expenses ($185,000 buyer price less the $170,000 seller contract). Results vary.</p>
      </section>
      <div id="after-story" tabIndex={-1} />
      <SampleCall />
      <Results />
      <Reviews />
      <WhatWeRun />
      <HumanAI />
      <AppsOrbit />
      <TeamTrust />
      <FaqList />
      <AuditSection />
    </PageShell>
  );
}
