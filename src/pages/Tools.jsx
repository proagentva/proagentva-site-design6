import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/site/CtaBand";
import ToolBadge from "@/components/site/ToolBadge";
import AppsOrbit from "@/components/sections/AppsOrbit";
import usePageMeta from "@/hooks/usePageMeta";
import { TOOLS, TOOL_CATS } from "@/content/tools";

export default function Tools() {
  usePageMeta({ title: "Tools We Know — CRMs, Dialers and Data Tools | Pro Agent VA Services", description: "Our team works inside the real estate tools you already use: REsimpli, Podio, smrtPhone, Mojo Dialer and more.", path: "/tools" });
  return (
    <PageShell>
      <PageHero kicker="Tools we know" title="Any tool you use, we already know it." sub="We work inside your stack from day one. If you use something new, we learn it at our cost." />
      <section className="bg-light py-24">
        <div className="wrap grid gap-10">
          {TOOL_CATS.map((c, i) => (
            <Reveal key={c} delay={i * 40}>
              <h2 className="text-[24px] text-navy-900">{c}</h2>
              <div className="mt-4 flex flex-wrap gap-3">
                {TOOLS.filter((t) => t.cat === c).map((t) => (
                  <ToolBadge key={t.name} name={t.name} size="lg" className={`ring-1 ${t.confirmed ? "ring-mist-200" : "ring-2 ring-dashed ring-[#FF8A1F]/70"}`} />
                ))}
              </div>
            </Reveal>
          ))}
          <p className="text-[15px] text-body-muted"><span className="ph">Orange outline</span> = suggested tool, keep only the ones your team has actually used. Logos replace these badges once provided.</p>
        </div>
      </section>
      <AppsOrbit />
      <CtaBand />
    </PageShell>
  );
}
