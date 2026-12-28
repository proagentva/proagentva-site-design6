import { Link } from "react-router-dom";
import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import { PhBlock } from "@/components/site/Ph";
import { VideoReview } from "@/components/sections/Reviews";
import { CASES, VIDEO_REVIEWS } from "@/content/proof";
import usePageMeta from "@/hooks/usePageMeta";

// One layout for every case study. Add a case in src/content/proof.js.
export default function CaseStudyPage({ slug }) {
  const c = CASES.find((x) => x.slug === slug);
  usePageMeta({ title: `${c.title} | Case Study`, description: c.line, path: `/results/${slug}` });
  const review = c.review == null ? null : VIDEO_REVIEWS[c.review];
  const before = c.rows.some((r) => r[1]);
  return (
    <PageShell>
      <PageHero title={c.title} sub={`${c.client}. ${c.type}.`} />
      <section className="bg-light py-20">
        <div className={`wrap grid gap-14 ${review ? "lg:grid-cols-[1.6fr_1fr]" : ""}`}>
          <div className="grid max-w-3xl content-start gap-12">
            <PhBlock label={c.image} className="aspect-[16/8]" />
            <div><h2 className="text-[32px] text-coal-900">The problem</h2><p className="lead mt-3 text-body-muted">{c.challenge}</p></div>
            <div><h2 className="text-[32px] text-coal-900">What we did</h2><p className="lead mt-3 text-body-muted">{c.solution}</p></div>
            <div>
              <h2 className="text-[32px] text-coal-900">What changed</h2>
              <table className="mt-4 w-full border-collapse text-left">
                {before && <thead><tr className="text-[16px] text-body-muted"><td /><th scope="col" className="py-2 pr-4 font-semibold">Before</th><th scope="col" className="py-2 font-semibold">After</th></tr></thead>}
                <tbody>{c.rows.map(([k, b, a]) => (
                  <tr key={k} className="border-t border-mist-200"><th scope="row" className="py-4 pr-4 font-semibold text-coal-900">{k}</th>{before && <td className="py-4 pr-4 text-body-muted">{b}</td>}<td className="py-4 text-[20px] font-extrabold text-brand-rust sm:text-[24px]">{a}</td></tr>
                ))}</tbody>
              </table>
              <p className="mt-4 text-[16px] text-body-muted">Results vary by market, budget and team.</p>
            </div>
            <Link to="/results" className="link justify-self-start text-coal-900">All results</Link>
          </div>
          {review && <VideoReview t={review} />}
        </div>
      </section>
      <CtaBand />
    </PageShell>
  );
}
