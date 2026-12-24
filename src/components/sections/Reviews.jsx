import { ExternalLink, Quote, Star } from "lucide-react";
import SectionHead from "../site/SectionHead";
import Reveal from "../site/Reveal";
import { Ph } from "../site/Ph";

// Only real, verifiable reviews go here — each platform links to its source.
const PLATFORMS = [
  { name: "Upwork", href: "#", note: "Job Success / rating" },
  { name: "Fiverr", href: "#", note: "Rating and review count" },
  { name: "Google", href: "#", note: "Google Business rating" },
];

export default function Reviews() {
  return (
    <section className="bg-deep-alt py-24">
      <div className="wrap">
        <SectionHead dark center kicker="Reviews" title="What clients say — on the record." sub="Every review links back to where it was posted." />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {PLATFORMS.map((p, i) => (
            <Reveal key={p.name} delay={i * 80} className="glass flex items-center justify-between gap-4 p-6">
              <div>
                <p className="text-[20px] font-bold">{p.name}</p>
                <p className="mt-1 flex items-center gap-2 text-[15px] text-soft">
                  <span className="flex text-brand-amber">{[0, 1, 2, 3, 4].map((k) => <Star key={k} className="h-4 w-4 fill-current" />)}</span>
                  <Ph>{p.note}</Ph>
                </p>
              </div>
              <a href={p.href} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label={`Read our reviews on ${p.name}`}><ExternalLink className="h-5 w-5" /></a>
            </Reveal>
          ))}
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <Reveal key={i} delay={i * 100} className="card p-7">
              <Quote className="h-8 w-8 text-brand-orange" />
              <p className="mt-4 text-[18px] leading-relaxed text-navy-900"><Ph>Real client review, word for word.</Ph></p>
              <div className="mt-6 flex items-center gap-3">
                <span className="h-12 w-12 rounded-full border-2 border-dashed border-[#FF8A1F]/70 bg-[#FF8A1F]/5" aria-hidden />
                <span className="text-[15px]"><span className="block font-semibold text-navy-900"><Ph>Name, company</Ph></span><span className="text-body-muted"><Ph>Source</Ph></span></span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
