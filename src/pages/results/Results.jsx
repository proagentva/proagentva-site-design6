import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import Reviews from "@/components/sections/Reviews";
import { CaseCard, CASES } from "@/components/sections/ResultsCards";
import { Ph } from "@/components/site/Ph";
import usePageMeta from "@/hooks/usePageMeta";

const BIG = ["calls made", "leads handled", "appointments set", "hours delivered"];

export default function Results() {
  usePageMeta({ title: "Results — Case Studies From Real Estate Clients | Pro Agent VA Services", description: "Real numbers from real estate businesses we run operations for.", path: "/results" });
  return (
    <PageShell>
      <PageHero kicker="Results" title="Real clients. Real numbers." sub="Every figure comes from a client's own CRM, dialer or ad account.">
        <div className="glass mt-12 grid grid-cols-2 divide-white/10 lg:grid-cols-4 lg:divide-x">
          {BIG.map((b) => (
            <div key={b} className="p-6">
              <p className="text-[32px] font-extrabold"><Ph>number</Ph></p>
              <p className="mt-1 text-[16px] capitalize text-soft">{b}</p>
            </div>
          ))}
        </div>
      </PageHero>
      <section className="bg-mist py-24">
        <div className="wrap grid gap-6 md:grid-cols-3">
          {[...CASES, ...CASES].map((c, i) => <CaseCard key={i} c={c} i={i % 3} />)}
        </div>
      </section>
      <Reviews />
      <CtaBand title="Want numbers like these?" />
    </PageShell>
  );
}
