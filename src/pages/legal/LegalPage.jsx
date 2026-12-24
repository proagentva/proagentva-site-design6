import PageShell from "@/components/site/PageShell";
import { Ph } from "@/components/site/Ph";
import usePageMeta from "@/hooks/usePageMeta";

export default function LegalPage({ title, path, sections }) {
  usePageMeta({ title: `${title} | Pro Agent VA Services`, description: `${title} for Pro Agent VA Services.`, path });
  return (
    <PageShell>
      <section className="bg-deep pb-16 pt-40"><div className="wrap"><h1 className="h-display">{title}</h1><p className="mt-4 text-soft">Last updated: <Ph>date</Ph></p></div></section>
      <section className="bg-light py-16">
        <div className="wrap max-w-3xl">
          {sections.map((s) => (
            <div key={s} className="mb-10">
              <h2 className="text-[24px] text-navy-900">{s}</h2>
              <p className="mt-3 text-[17px]"><Ph>Wording to be provided.</Ph></p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
