import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import Reveal from "../site/Reveal";
import { Ph } from "../site/Ph";
import { trackEvent } from "@/lib/analytics";

// Drop the recording in /public and set src, e.g. "/sample-call.mp3".
// Remove the seller's name, number and address first, and get permission.
const CALL = { src: null, moments: ["Why they're selling", "How soon", "Asking price", "Property condition"] };
const BARS = Array.from({ length: 64 }, (_, i) => 18 + Math.round(Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.37)) * 78));

export default function SampleCall() {
  const audio = useRef(null);
  const [on, setOn] = useState(false);
  const [p, setP] = useState(0);
  const toggle = () => {
    if (!CALL.src) return;
    if (on) audio.current.pause();
    else { audio.current.play(); trackEvent("sample_call_play"); }
  };
  return (
    <section className="bg-light py-20 sm:py-24">
      <div className="wrap grid items-center [&>*]:min-w-0 gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <Reveal>
          <h2 className="h-section text-coal-900">Hear us qualify a seller.</h2>
          <p className="lead mt-4 text-body-muted">Judge us the way your sellers will: by the call.</p>
        </Reveal>
        <Reveal delay={100} className="bg-deep-alt rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-5">
            <button onClick={toggle} aria-disabled={!CALL.src} aria-label={on ? "Pause the sample call" : "Play the sample call"} className={`grid h-16 w-16 shrink-0 place-items-center rounded-full text-[#180800] ${CALL.src ? "bg-brand-orange" : "cursor-not-allowed bg-brand-orange/60"}`}>
              {on ? <Pause className="h-7 w-7 fill-current" /> : <Play className="ml-1 h-7 w-7 fill-current" />}
            </button>
            <div className="flex h-16 min-w-0 flex-1 items-center gap-[2px] sm:gap-[3px] overflow-hidden" aria-hidden>
              {BARS.map((h, i) => <span key={i} className={`min-w-[2px] flex-1 rounded-full ${i % 2 ? "max-sm:hidden" : ""}`} style={{ height: `${h}%`, background: i / BARS.length < p ? "#FF6A2B" : "rgba(255,255,255,.32)" }} />)}
            </div>
          </div>
          <p className="mt-6 font-semibold">What our caller finds out</p>
          <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {CALL.moments.map((m) => <li key={m} className="border-t-2 border-brand-orange pt-2 text-[16px] leading-snug text-soft">{m}</li>)}
          </ul>
          <p className="mt-6 border-t border-white/15 pt-5 text-soft">We only count a lead as qualified when the owner is open to selling and we know all four.</p>
          {!CALL.src && <p className="mt-6"><Ph>Add a real call recording here</Ph></p>}
          {CALL.src && <audio ref={audio} src={CALL.src} preload="none" onPlay={() => setOn(true)} onPause={() => setOn(false)} onTimeUpdate={(e) => setP(e.target.currentTime / (e.target.duration || 1))} />}
        </Reveal>
      </div>
    </section>
  );
}
