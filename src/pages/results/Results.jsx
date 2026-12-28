import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import Reviews from "@/components/sections/Reviews";
import { CaseGrid } from "@/components/sections/Results";
import { crumbs } from "@/lib/schema";
import usePageMeta from "@/hooks/usePageMeta";

export default function ResultsPage() {
  usePageMeta({ title: "Results and Case Studies | Pro Agent VA Services", description: "Client results in cold calling, CRM management, paid ads and social media, with video reviews from the real estate teams we work with.", path: "/results", schema: crumbs(["Results", "/results"]) });
  return (
    <PageShell>
      <PageHero title="Real clients. Real results." sub="What we did, what changed and what clients say about it." />
      <section className="bg-mist section"><div className="wrap"><h2 className="sr-only">Case studies</h2><CaseGrid /></div></section>
      <Reviews />
      <CtaBand />
    </PageShell>
  );
}
