import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import Reviews from "@/components/sections/Reviews";
import { CaseCard } from "@/components/sections/Results";
import { CASES } from "@/content/proof";
import usePageMeta from "@/hooks/usePageMeta";

export default function ResultsPage() {
  usePageMeta({ title: "Results and Case Studies | Pro Agent VA Services", description: "Real results from real estate businesses: 160 seller leads a month from 3 cold callers, 13+ deals in a quarter and a 7.5x return on ad spend.", path: "/results" });
  return (
    <PageShell>
      <PageHero title="The numbers our clients got." />
      <section className="bg-mist py-20">
        <div className="wrap"><div className="grid gap-6 md:grid-cols-2">{CASES.map((c) => <CaseCard key={c.slug} c={c} />)}</div><p className="mt-6 text-[16px] text-body-muted">Results vary by market, budget and team.</p></div>
      </section>
      <Reviews />
      <CtaBand />
    </PageShell>
  );
}
