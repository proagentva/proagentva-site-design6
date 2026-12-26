import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import TierPicker from "@/components/sections/TierPicker";
import WhatWeRun from "@/components/sections/WhatWeRun";
import usePageMeta from "@/hooks/usePageMeta";

export default function Solutions() {
  usePageMeta({ title: "Find Your System | Pro Agent VA Services", description: "Four operations systems for U.S. real estate businesses, from first deals to multi-market teams.", path: "/solutions" });
  return (
    <PageShell>
      <PageHero title="Start with where you are today." sub="Pick your stage to see the system built for it." />
      <TierPicker />
      <WhatWeRun />
      <CtaBand />
    </PageShell>
  );
}
