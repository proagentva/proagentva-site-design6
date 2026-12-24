import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BellRing, CalendarCheck2, CheckCircle2, Database, FileSignature, PhoneCall, Repeat2, X } from "lucide-react";
import { WithPh } from "../site/Ph";
import { SceneWithout, SceneWith } from "./LeadScenes";

// One lead's journey, side by side: what happens without an operations team
// (left) and with ProAgent VA (right). The section pins while you scroll and
// each scroll step moves the story forward. Scenes are animations for now;
// photos can replace them later.
export const STEPS = [
  { time: "11:04 PM", title: "A motivated seller calls.", Icon: BellRing, who: ["ai"],
    without: "Voicemail. They hang up and call the next buyer on Google.",
    with: "An instant text goes out and a caller is assigned." },
  { time: "11:06 PM", title: "Time to call back.", Icon: PhoneCall, who: ["human"],
    without: "Called back the next afternoon. They've already talked to two buyers.",
    with: "A trained caller reaches them in {ph:minutes}, while they're still on their phone." },
  { time: "11:14 PM", title: "Qualifying the seller.", Icon: CheckCircle2, who: ["human"],
    without: "A few notes on a sticky pad. Nobody knows the timeline or the price.",
    with: "Condition, timeline, motivation and asking price — captured with your script." },
  { time: "11:15 PM", title: "Recording the lead.", Icon: Database, who: ["ai", "human"],
    without: "Half the details are in a text thread. The rest are lost.",
    with: "AI fills the CRM record from the call; a person checks it before it's saved." },
  { time: "Next morning", title: "Setting the appointment.", Icon: CalendarCheck2, who: ["human"],
    without: "Your acquisitions rep starts the day chasing cold leads.",
    with: "Your rep wakes up to a booked appointment and a full lead summary." },
  { time: "Weeks 1–8", title: "Following up.", Icon: Repeat2, who: ["ai", "human"],
    without: "One call, then forgotten. This is where most deals are lost.",
    with: "AI schedules every touch; people make the calls that matter." },
  { time: "Day {ph:X}", title: "The outcome.", Icon: FileSignature, who: ["you"],
    without: "The seller signs with another buyer. You paid for the lead anyway.",
    with: "Under contract. You did the deal — we ran everything behind it." },
];

function LeadCard({ s, i }) {
  return (
    <div key={i} className="story-in w-full rounded-[28px] bg-white p-6 text-navy-900 shadow-[0_40px_80px_-30px_rgba(0,0,0,.7),0_0_0_1px_rgba(255,255,255,.4)]">
      <div className="flex items-center justify-between text-[14px] font-semibold text-body-muted">
        <span><WithPh text={s.time} /></span>
        <span className="flex gap-1.5">{s.who.map((w) => <span key={w} className={`chip ${w === "ai" ? "bg-sky-100 text-sky-800" : w === "human" ? "bg-orange-100 text-orange-800" : "bg-green-100 text-green-800"}`}>{w === "ai" ? "AI" : w === "human" ? "Person" : "You"}</span>)}</span>
      </div>
      <span className="mt-5 grid h-16 w-16 place-items-center rounded-2xl text-white" style={{ background: "linear-gradient(135deg,#FF6A00,#FFA048)" }}>
        <s.Icon className="h-8 w-8" />
      </span>
      <p className="mt-4 text-[24px] font-extrabold leading-tight">{s.title}</p>
      <div className="mt-4 rounded-2xl bg-mist-50 p-4 text-[15px]">
        <p className="font-semibold text-navy-900">Seller lead</p>
        <p className="text-body-muted">3 bed · needs repairs · <span className="ph">city</span></p>
      </div>
      <p className="mt-4 text-[14px] font-semibold text-body-muted">Step {i + 1} of {STEPS.length}</p>
    </div>
  );
}

function Side({ s, i, good }) {
  return (
    <div key={i} className={`story-in flex h-full flex-col rounded-[28px] p-6 ${good ? "border border-brand-green/30 bg-[linear-gradient(160deg,rgba(37,99,235,.25),rgba(74,222,128,.08))]" : "border border-red-400/20 bg-[linear-gradient(160deg,rgba(80,20,30,.45),rgba(30,30,45,.5))]"}`}>
      <p className={`flex items-center gap-2 text-[15px] font-bold ${good ? "text-brand-green" : "text-red-300"}`}>
        {good ? <CheckCircle2 className="h-5 w-5" /> : <X className="h-5 w-5" />}
        {good ? "With ProAgent VA" : "Without an operations team"}
      </p>
      <div className="mt-4 grid flex-1 place-items-center rounded-2xl bg-black/25 p-4" aria-hidden>
        {good ? <SceneWith i={i} /> : <SceneWithout i={i} />}
      </div>
      <p className={`mt-4 text-[18px] leading-snug ${good ? "text-white" : "text-[#E6C9CE]"}`}><WithPh text={good ? s.with : s.without} /></p>
    </div>
  );
}

export default function LeadStory() {
  const ref = useRef(null);
  const [i, setI] = useState(0);
  useEffect(() => {
    const on = () => {
      const el = ref.current;
      if (!el || window.innerWidth < 1024) return;
      const r = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const p = Math.min(0.999, Math.max(0, -r.top / total));
      setI(Math.floor(p * STEPS.length));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);
  const s = STEPS[i];

  return (
    <section className="bg-deep-alt relative" aria-labelledby="story-title">
      <div className="wrap pb-6 pt-24 text-center">
        <p className="mb-3 text-[16px] font-semibold text-brand-amber">Follow one lead</p>
        <h2 id="story-title" className="h-section mx-auto max-w-3xl">Same lead. Two very different outcomes.</h2>
        <p className="lead mx-auto mt-5 max-w-2xl text-soft">A seller calls at 11pm. Scroll to see what happens without an operations team — and with one.</p>
        <a href="#after-story" className="mt-3 inline-block text-[15px] font-semibold text-white/70 underline underline-offset-4 hover:text-white">Skip the story</a>
      </div>

      {/* Desktop: pinned, scroll-driven */}
      <div ref={ref} className="relative hidden lg:block" style={{ height: `${STEPS.length * 75 + 25}vh` }}>
        <div className="sticky top-0 flex h-screen flex-col justify-center pt-16">
          <div className="wrap">
            <div className="mb-6 flex items-center gap-4">
              <span className="w-28 text-[16px] font-bold text-brand-amber"><WithPh text={s.time} /></span>
              <div className="flex flex-1 gap-2" aria-hidden>
                {STEPS.map((_, k) => <span key={k} className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${k <= i ? "bg-brand-orange" : "bg-white/15"}`} />)}
              </div>
            </div>
            <div className="grid min-h-[480px] grid-cols-[1fr_340px_1fr] items-stretch gap-6" aria-live="polite">
              <Side s={s} i={i} good={false} />
              <div className="flex items-center"><LeadCard s={s} i={i} /></div>
              <Side s={s} i={i} good />
            </div>
            <div className={`mt-8 text-center transition-opacity duration-500 ${i === STEPS.length - 1 ? "opacity-100" : "pointer-events-none opacity-0"}`}>
              <Link to="/free-audit" className="btn btn-primary" tabIndex={i === STEPS.length - 1 ? 0 : -1}>See how many leads you're losing <ArrowRight className="h-5 w-5" /></Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile and tablet: every step stacked */}
      <div className="wrap grid gap-12 pb-20 pt-6 lg:hidden">
        {STEPS.map((st, k) => (
          <div key={k}>
            <LeadCard s={st} i={k} />
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Side s={st} i={k} good={false} />
              <Side s={st} i={k} good />
            </div>
          </div>
        ))}
        <Link to="/free-audit" className="btn btn-primary">See how many leads you're losing <ArrowRight className="h-5 w-5" /></Link>
      </div>
      <span id="after-story" />
    </section>
  );
}
