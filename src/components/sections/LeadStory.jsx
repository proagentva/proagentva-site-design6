import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BellRing, CalendarCheck2, CheckCircle2, Database, FileSignature, PhoneCall, PhoneMissed, Repeat2, X } from "lucide-react";
import { WithPh } from "../site/Ph";

// The lead's journey, told as you scroll. Each step: what goes wrong without an
// operations team, what happens with us, and who does it (AI or a person).
// Scene pictures are drawn stand-ins; Saif can swap in real photos later.
const STEPS = [
  {
    time: "11:04 PM",
    title: "A motivated seller calls.",
    without: "Voicemail. They call the next buyer on Google.",
    with: "An instant text goes out and a caller is assigned.",
    who: ["ai"],
    Icon: BellRing,
  },
  {
    time: "11:06 PM",
    title: "Called back in {ph:minutes}.",
    without: "Called back the next afternoon. They've already talked to two buyers.",
    with: "A trained caller reaches them while they're still on their phone.",
    who: ["human"],
    Icon: PhoneCall,
  },
  {
    time: "11:14 PM",
    title: "Qualified with your script.",
    without: "Notes on a sticky pad. Nobody knows the timeline or the price.",
    with: "Condition, timeline, motivation and asking price — captured every time.",
    who: ["human"],
    Icon: CheckCircle2,
  },
  {
    time: "11:15 PM",
    title: "Logged in your CRM.",
    without: "Half the lead is in a text thread. The rest is lost.",
    with: "AI fills the record from the call; a person checks it before it's saved.",
    who: ["ai", "human"],
    Icon: Database,
  },
  {
    time: "Next morning",
    title: "Appointment on your calendar.",
    without: "Your acquisitions rep starts the day chasing.",
    with: "Your rep wakes up to a booked appointment and a full lead summary.",
    who: ["human"],
    Icon: CalendarCheck2,
  },
  {
    time: "Weeks 1–8",
    title: "Followed up until they're ready.",
    without: "One call, then forgotten. Most deals are lost here.",
    with: "AI schedules every touch; people make the calls that matter.",
    who: ["ai", "human"],
    Icon: Repeat2,
  },
  {
    time: "Day {ph:X}",
    title: "Under contract.",
    without: "",
    with: "You did the deal. We ran everything behind it.",
    who: ["you"],
    Icon: FileSignature,
  },
];

const WHO = {
  ai: <span className="tag-ai">AI</span>,
  human: <span className="tag-human">Person</span>,
  you: <span className="chip bg-brand-green/15 text-brand-green ring-1 ring-brand-green/40">You</span>,
};

function Scene({ i }) {
  const s = STEPS[i];
  const tints = ["#1E3A8A", "#0E4A7A", "#1E3A8A", "#16286A", "#0E4A7A", "#1E3A8A", "#14532D"];
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-white/10 shadow-2xl" style={{ background: `radial-gradient(80% 70% at 30% 20%, ${tints[i]}, #081029 75%)` }}>
      <div aria-hidden className="absolute inset-0 opacity-30" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
      <span className="absolute left-4 top-4 rounded-full bg-black/40 px-3 py-1 text-[12px] font-semibold text-white/70">Photo placeholder — scene {i + 1}</span>
      <div className="absolute inset-0 grid place-items-center p-6">
        <div className="w-full max-w-[340px] rounded-3xl bg-white p-5 text-navy-900 shadow-[0_30px_60px_-20px_rgba(0,0,0,.6)]">
          <div className="flex items-center justify-between text-[13px] font-semibold text-body-muted">
            <span><WithPh text={s.time} /></span>
            <span className="flex gap-1">{s.who.map((w) => <span key={w} className={`h-2.5 w-2.5 rounded-full ${w === "ai" ? "bg-brand-sky" : w === "human" ? "bg-brand-amber" : "bg-green-500"}`} />)}</span>
          </div>
          <div className="mt-4 flex items-center gap-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-white" style={{ background: "linear-gradient(135deg,#FF6A00,#FFA048)" }}>
              <s.Icon className="h-7 w-7" />
            </span>
            <div>
              <p className="text-[19px] font-bold leading-tight"><WithPh text={s.title} /></p>
              <p className="mt-1 text-[14px] text-body-muted">Seller lead · 3 bed · <span className="ph">city</span></p>
            </div>
          </div>
          {i === 0 && <div className="mt-4 flex items-center gap-2 rounded-xl bg-red-50 px-3 py-2 text-[14px] font-semibold text-red-700"><PhoneMissed className="h-4 w-4" /> Missed call — after hours</div>}
          {i > 0 && i < 6 && (
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-mist-200">
              <div className="h-full rounded-full" style={{ width: `${(i / 6) * 100}%`, background: "linear-gradient(90deg,#2563EB,#5BB8F5)" }} />
            </div>
          )}
          {i === 6 && <div className="mt-4 flex items-center gap-2 rounded-xl bg-green-50 px-3 py-2 text-[14px] font-semibold text-green-700"><CheckCircle2 className="h-4 w-4" /> Contract signed</div>}
        </div>
      </div>
    </div>
  );
}

function Step({ s, i, setActive }) {
  const ref = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setActive(i), { rootMargin: "-45% 0px -45% 0px" });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [i, setActive]);
  return (
    <div ref={ref} className="flex min-h-0 flex-col justify-center py-8 lg:min-h-[68vh] lg:py-0">
      <div className="mb-6 lg:hidden"><Scene i={i} /></div>
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-[15px] font-bold text-brand-amber"><WithPh text={s.time} /></span>
        {s.who.map((w) => <span key={w}>{WHO[w]}</span>)}
      </div>
      <h3 className="mt-3 text-[30px] font-extrabold leading-tight sm:text-[38px]"><WithPh text={s.title} /></h3>
      <div className="panel mt-6 grid gap-4 p-6">
        {s.without && (
          <p className="flex gap-3 text-[17px] text-soft">
            <X className="mt-1 h-5 w-5 shrink-0 text-red-400" /><span><span className="font-semibold text-white">Without an operations team:</span> {s.without}</span>
          </p>
        )}
        <p className="flex gap-3 text-[17px] text-white">
          <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-brand-green" /><span><span className="font-semibold">With ProAgent VA:</span> {s.with}</span>
        </p>
      </div>
    </div>
  );
}

export default function LeadStory() {
  const [active, setActive] = useState(0);
  return (
    <section className="bg-deep-alt relative" aria-labelledby="story-title">
      <div className="wrap pt-24">
        <div className="max-w-3xl">
          <p className="mb-3 text-[16px] font-semibold text-brand-amber">Follow one lead</p>
          <h2 id="story-title" className="h-section">What happens to a lead at 11pm — with and without us.</h2>
          <p className="lead mt-5 text-soft">Scroll to follow one seller from the first call to a signed contract.</p>
          <a href="#after-story" className="mt-4 inline-block text-[15px] font-semibold text-white/70 underline underline-offset-4 hover:text-white">Skip the story</a>
        </div>
      </div>
      <div className="wrap grid gap-10 pb-24 lg:grid-cols-2 lg:gap-16">
        <div className="hidden lg:block">
          <div className="sticky top-[14vh] py-10">
            <Scene i={active} />
            <div className="mt-6 flex gap-2" aria-hidden>
              {STEPS.map((_, i) => <span key={i} className={`h-1.5 flex-1 rounded-full transition ${i <= active ? "bg-brand-orange" : "bg-white/15"}`} />)}
            </div>
          </div>
        </div>
        <div>
          {STEPS.map((s, i) => <Step key={i} s={s} i={i} setActive={setActive} />)}
          <div className="pt-6">
            <Link to="/free-audit" className="btn btn-primary">See how many leads you're losing <ArrowRight className="h-5 w-5" /></Link>
          </div>
        </div>
      </div>
      <span id="after-story" />
    </section>
  );
}
