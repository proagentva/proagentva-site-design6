import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import ServiceCards from "@/components/sections/ServiceCards";
import HowItWorks from "@/components/sections/HowItWorks";
import { crumbs } from "@/lib/schema";
import usePageMeta from "@/hooks/usePageMeta";

export default function Services() {
  usePageMeta({ title: "Services: Operations, Growth & Technology | Pro Agent VA Services", description: "Managed real estate operations, marketing and lead generation, and custom software and automation. One accountable team for U.S. real estate businesses.", path: "/services", schema: crumbs(["Services", "/services"]) });
  return (
    <PageShell>
      <PageHero title="Operations, Growth and Technology." sub="Each one works on its own. Together, they cover everything from finding a lead to closing the file." />
      <ServiceCards head={false} />
      <HowItWorks />
      <CtaBand title="Not sure where to start?" sub="The free audit will show which service would make the biggest difference first." />
    </PageShell>
  );
}
