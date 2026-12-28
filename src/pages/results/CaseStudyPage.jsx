import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import { VideoReview } from "@/components/sections/Reviews";
import { CASES, VIDEO_REVIEWS } from "@/content/proof";
import { crumbs } from "@/lib/schema";
import usePageMeta from "@/hooks/usePageMeta";

// One template for every case study. Sections: background, challenge, starting
// point, diagnosis, solution, tools, results, period, evidence and review.
// Anything missing in src/content/proof.js is left out of the page.
export default function CaseStudyPage({ slug }) {
  const c = CASES.find((x) => x.slug === slug);
  usePageMeta({ title: `${c.title} | Case Study`, description: `${c.line} ${c.type} case study from Pro Agent VA Services.`, path: `/results/${slug}`, schema: crumbs(["Results", "/results"], [c.client, `/results/${slug}`]) });
  const review = c.review == null ? null : VIDEO_REVIEWS[c.review];
  const next = CASES[(CASES.indexOf(c) + 1) % CASES.length];
  const facts = [["Client", c.client], ["Service", `${c.vertical}: ${c.type}`], ["Period", c.period], ["Tools", c.tools]].filter(([, v]) => v);
  const story = [["The challenge", c.challenge], ["Where they started", c.before], ["What we found", c.diagnosis], ["What we did", c.solution]].filter(([, v]) => v);
  return (
    <PageShell>
      <PageHero title={c.title} sub={c.background} crumb={["All results", "/results"]} />
      <section className="bg-light section">
        <div className={`wrap grid gap-14 ${review ? "lg:grid-cols-[1.7fr_1fr]" : ""}`}>
          <div className="grid max-w-3xl content-start gap-11">
            <dl className="grid gap-x-8 border-b border-mist-200 sm:grid-cols-2">{facts.map(([k, v]) => <div key={k} className="border-t border-mist-200 py-4"><dt className="text-[16px] text-body-muted">{k}</dt><dd className="font-bold leading-snug text-coal-900">{v}</dd></div>)}</dl>
            {story.map(([t, d]) => <div key={t}><h2 className="text-[30px] text-coal-900">{t}</h2><p className="lead mt-3 text-body-muted">{d}</p></div>)}
            <div>
              <h2 className="text-[30px] text-coal-900">What changed</h2>
              {c.rows && <table className="mt-4 w-full border-collapse text-left"><tbody>{c.rows.map(([k, v]) => <tr key={k} className="border-t border-mist-200"><th scope="row" className="py-4 pr-4 font-semibold text-coal-900">{k}</th><td className="py-4 text-right text-[21px] font-extrabold text-brand-rust sm:text-[26px]">{v}</td></tr>)}</tbody></table>}
              {c.results && <ul className="mt-5 grid gap-3">{c.results.map((r) => <li key={r} className="flex gap-3 text-[20px] font-semibold leading-snug text-coal-900"><Check className="mt-1 h-5 w-5 shrink-0 text-brand-rust" aria-hidden />{r}</li>)}</ul>}
              <p className="mt-5 text-[16px] text-body-muted">{c.evidence ? `${c.evidence} ` : ""}This is one client's result, not a promise of yours.</p>
            </div>
          </div>
          {review && <VideoReview t={review} />}
        </div>
      </section>
      <section className="bg-mist py-12"><div className="wrap"><p className="text-body-muted">Next case study</p><Link to={`/results/${next.slug}`} className="link mt-1 inline-block text-[24px] font-bold leading-snug text-coal-900">{next.title}</Link></div></section>
      <CtaBand />
    </PageShell>
  );
}
