import { useState } from "react";
import { Play } from "lucide-react";
import SectionHead from "../site/SectionHead";
import Reveal from "../site/Reveal";
import { PhBlock } from "../site/Ph";
import { VIDEO_REVIEWS, WRITTEN_REVIEWS } from "@/content/proof";

export function VideoReview({ t }) {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className="flex h-full flex-col">
      <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-coal-900">
        {playing ? (
          <iframe src={`https://www.youtube-nocookie.com/embed/${t.videoId}?autoplay=1&rel=0`} title={`${t.name} video review`} className="h-full w-full" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play ${t.name}'s video review`} className="group h-full w-full">
            <img src={`https://i.ytimg.com/vi/${t.videoId}/oardefault.jpg`} alt="" loading="lazy" onError={(e) => { const i = e.currentTarget; if (i.src.includes("oardefault")) i.src = i.src.replace("oardefault", "hqdefault"); else i.style.display = "none"; }} className="h-full w-full object-cover" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <span className="absolute bottom-5 left-5 inline-flex items-center gap-3 font-semibold text-white"><span className="grid h-14 w-14 place-items-center rounded-full bg-brand-orange text-[#180800] transition group-hover:scale-105"><Play className="ml-0.5 h-6 w-6 fill-current" /></span>Watch</span>
          </button>
        )}
      </div>
      <blockquote className="mt-5 text-[19px] leading-relaxed text-coal-900">“{t.quote}”</blockquote>
      <figcaption className="mt-4 text-[16px] text-body-muted"><span className="font-bold text-coal-900">{t.name}</span><br />{t.company}</figcaption>
    </figure>
  );
}

export default function Reviews() {
  return (
    <section className="bg-light py-20 sm:py-24">
      <div className="wrap">
        <SectionHead title="Hear it from the people we work with." />
        <div className="-mx-5 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0">{VIDEO_REVIEWS.map((t, i) => <Reveal key={t.name} delay={i * 80} className="w-[76vw] max-w-[320px] shrink-0 snap-center md:w-auto md:max-w-none"><VideoReview t={t} /></Reveal>)}</div>
        <div className="mt-14 grid gap-8 border-t border-mist-200 pt-10 md:grid-cols-3">
          {WRITTEN_REVIEWS.map((t) => (
            <Reveal as="figure" key={t.name}>
              <blockquote className="text-[19px] leading-relaxed text-coal-900">“{t.quote}”</blockquote>
              <figcaption className="mt-4 text-[16px] text-body-muted"><span className="font-bold text-coal-900">{t.name}</span><br />{t.company}</figcaption>
            </Reveal>
          ))}
          <PhBlock label="A real text message from a client" className="min-h-[200px]" />
        </div>
      </div>
    </section>
  );
}
