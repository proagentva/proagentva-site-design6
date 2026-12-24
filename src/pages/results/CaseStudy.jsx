import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import PageShell from "@/components/site/PageShell";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/site/CtaBand";
import { Ph, PhBlock } from "@/components/site/Ph";
import usePageMeta from "@/hooks/usePageMeta";

// Template for one case study. Each real case study will copy this layout.
export default function CaseStudy() {
  usePageMeta({ title: "Case Study | Pro Agent VA Services", description: "How one real estate business changed its numbers with ProAgent VA.", path: "/results/case-study" });
  return (
    <PageShell>
      <section className="bg-deep pb-20 pt-40">
        <div className="wrap">
          <Link to="/results" className="inline-flex items-center gap-2 text-[16px] font-semibold text-soft hover:text-white"><ArrowLeft className="h-4 w-4" /> All results</Link>
          <p className="mt-8 text-[16px] font-semibold text-brand-amber"><Ph>Client name · business type · market</Ph></p>
          <h1 className="h-display mt-3 max-w-4xl"><Ph>Headline with the result, e.g. "From missed calls to X appointments a month"</Ph></h1>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="glass p-6"><p className="text-[38px] font-extrabold"><Ph>number</Ph></p><p className="mt-1 text-soft"><Ph>what it measures</Ph></p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-light py-20">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_340px]">
          <div className="grid gap-12">
            {["The challenge", "What we set up", "The results"].map((h) => (
              <Reveal key={h}>
                <h2 className="text-[30px] text-navy-900">{h}</h2>
                <p className="mt-4 text-[18px]"><Ph>Two or three short paragraphs.</Ph></p>
                {h === "What we set up" && <PhBlock label="Screenshot of the system or dashboard" className="mt-6 aspect-[16/9]" />}
              </Reveal>
            ))}
            <Reveal className="card p-8">
              <p className="text-[22px] font-semibold leading-relaxed text-navy-900"><Ph>Client quote, word for word</Ph></p>
              <p className="mt-4 text-body-muted"><Ph>Name, role</Ph></p>
            </Reveal>
          </div>
          <aside className="card h-fit p-6 lg:sticky lg:top-28">
            <p className="text-[18px] font-bold text-navy-900">At a glance</p>
            <dl className="mt-4 grid gap-3 text-[16px]">
              {["Tier", "Team size", "Tools", "Started"].map((k) => (
                <div key={k} className="flex justify-between gap-4 border-b border-mist-200 pb-3"><dt className="text-body-muted">{k}</dt><dd className="font-semibold text-navy-900"><Ph>—</Ph></dd></div>
              ))}
            </dl>
          </aside>
        </div>
      </section>
      <CtaBand />
    </PageShell>
  );
}
