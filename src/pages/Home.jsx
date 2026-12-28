import PageShell from "@/components/site/PageShell";
import usePageMeta from "@/hooks/usePageMeta";
import HeroHome from "@/components/sections/HeroHome";
import ClientsMap from "@/components/sections/ClientsMap";
import Problem from "@/components/sections/Problem";
import LostDealsCalculator from "@/components/sections/LostDealsCalculator";
import Solution from "@/components/sections/Solution";
import SampleCall from "@/components/sections/SampleCall";
import ServiceCards from "@/components/sections/ServiceCards";
import Results from "@/components/sections/Results";
import HumanAI from "@/components/sections/HumanAI";
import AppsOrbit from "@/components/sections/AppsOrbit";
import HowItWorks from "@/components/sections/HowItWorks";
import Reviews from "@/components/sections/Reviews";
import TeamTrust from "@/components/sections/TeamTrust";
import FaqList from "@/components/sections/FaqList";
import AuditSection from "@/components/sections/AuditSection";
import { FAQ } from "@/content/faq";

export default function Home() {
  usePageMeta({
    title: "Managed Real Estate Operations, Growth & Technology | Pro Agent VA",
    description: "You're not short on leads. You're losing them. We manage lead response, follow-up, marketing, automation and custom systems for U.S. real estate businesses.",
    path: "",
  });
  return (
    <PageShell>
      <HeroHome />
      <ClientsMap />
      <Problem />
      <LostDealsCalculator />
      <Solution />
      <SampleCall />
      <ServiceCards />
      <Results />
      <AppsOrbit />
      <HumanAI />
      <HowItWorks />
      <Reviews />
      <TeamTrust />
      <FaqList items={FAQ.slice(0, 6)} more />
      <AuditSection />
    </PageShell>
  );
}
