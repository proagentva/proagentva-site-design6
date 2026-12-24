import { Check, Headphones, Home, MessageSquare, Phone, ShieldCheck, Voicemail } from "lucide-react";

// Small looping animations for each step of the lead story.
// Left side ("without") is muted and red-tinted; right side ("with") is bright.
// Each scene restarts when its step comes up because the parent re-keys it.

const box = "relative flex h-[190px] w-full max-w-[300px] flex-col items-center justify-center";

export function SceneWithout({ i }) {
  switch (i) {
    case 0:
      return (
        <div className={box}>
          <div className="anim-ring grid h-20 w-20 place-items-center rounded-full bg-white/10"><Phone className="h-9 w-9 text-white/70" /></div>
          <div className="anim-pop mt-5 flex items-center gap-2 rounded-xl bg-red-500/20 px-4 py-2.5 text-[15px] font-semibold text-red-200 [animation-delay:1.4s]">
            <Voicemail className="h-5 w-5" /> Voicemail · no answer
          </div>
        </div>
      );
    case 1:
      return (
        <div className={box}>
          <div className="relative h-24 w-24 rounded-full border-4 border-white/25">
            <span className="anim-spin-fast absolute left-1/2 top-1/2 h-9 w-1 origin-bottom -translate-x-1/2 -translate-y-full rounded bg-red-300" />
            <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-300" />
          </div>
          <p className="anim-pop mt-4 text-[15px] font-semibold text-red-200 [animation-delay:1.6s]">Called back: next day, 2:30 PM</p>
        </div>
      );
    case 2:
      return (
        <div className={box}>
          <div className="w-44 -rotate-3 rounded-md bg-[#E9D98A] p-4 text-[#5A4A12] shadow-lg">
            <span className="block h-2 w-28 rounded bg-[#5A4A12]/40" />
            <span className="mt-2 block h-2 w-20 rounded bg-[#5A4A12]/40" />
            <span className="mt-2 block h-2 w-24 rounded bg-[#5A4A12]/30" />
            <div className="mt-3 flex gap-3 text-[15px] font-bold text-red-700">
              <span className="anim-pop [animation-delay:.5s]">price?</span>
              <span className="anim-pop [animation-delay:1s]">when?</span>
              <span className="anim-pop [animation-delay:1.5s]">??</span>
            </div>
          </div>
        </div>
      );
    case 3:
      return (
        <div className={box}>
          {[[-60, -40, ".3s"], [50, -30, ".8s"], [-40, 35, "1.3s"], [55, 40, "1.8s"]].map(([x, y, d], k) => (
            <span key={k} className="anim-lose absolute flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-2 text-[13px] text-white/70" style={{ translate: `${x}px ${y}px`, animationDelay: d }}>
              <MessageSquare className="h-4 w-4" /> {["3 bed…", "call me", "asking?", "address"][k]}
            </span>
          ))}
          <p className="anim-pop absolute bottom-0 text-[15px] font-semibold text-red-200 [animation-delay:2.4s]">Details lost</p>
        </div>
      );
    case 4:
      return (
        <div className={box}>
          <div className="grid w-52 grid-cols-5 gap-1.5 rounded-xl bg-white/5 p-3">
            {Array.from({ length: 15 }, (_, k) => <span key={k} className="h-6 rounded bg-white/10" />)}
          </div>
          <p className="mt-4 text-[15px] font-semibold text-red-200">No appointments today<span className="anim-dots" /></p>
        </div>
      );
    case 5:
      return (
        <div className={box}>
          <div className="flex w-56 items-center justify-between">
            {Array.from({ length: 6 }, (_, k) => (
              <span key={k} className="flex flex-1 items-center last:flex-none">
                <span className={`h-4 w-4 shrink-0 rounded-full ${k === 0 ? "bg-red-300" : "border-2 border-dashed border-white/25"}`} />
                {k < 5 && <span className="h-0.5 flex-1 border-t-2 border-dashed border-white/15" />}
              </span>
            ))}
          </div>
          <div className="mt-2 flex w-56 justify-between text-[12px] text-white/50"><span>Wk 1</span><span>Wk 8</span></div>
          <p className="anim-pop mt-4 text-[15px] font-semibold text-red-200 [animation-delay:1s]">Forgotten after one call</p>
        </div>
      );
    default:
      return (
        <div className={box}>
          <Home className="h-20 w-20 text-white/40" />
          <span className="anim-stamp absolute rotate-[-10deg] rounded-md border-4 border-red-400 px-3 py-1 text-[18px] font-extrabold uppercase text-red-300">Signed with<br />another buyer</span>
        </div>
      );
  }
}

export function SceneWith({ i }) {
  switch (i) {
    case 0:
      return (
        <div className={box}>
          <div className="w-56 rounded-2xl bg-white p-3 text-navy-900 shadow-lg">
            <p className="text-[12px] font-semibold text-body-muted">Text message · 0:04</p>
            <p className="anim-pop mt-2 rounded-2xl rounded-bl-sm bg-brand-blue px-3 py-2 text-[14px] leading-snug text-white [animation-delay:.4s]">
              Thanks for calling! A specialist will call you back in a few minutes.
            </p>
            <p className="anim-pop mt-2 ml-auto w-fit rounded-2xl rounded-br-sm bg-mist-100 px-3 py-2 text-[14px] [animation-delay:1.4s]">Great, thanks 👍</p>
          </div>
        </div>
      );
    case 1:
      return (
        <div className={box}>
          <div className="grid h-16 w-16 place-items-center rounded-full bg-brand-green/20"><Headphones className="h-8 w-8 text-brand-green" /></div>
          <div className="mt-4 flex h-10 items-end gap-1.5">
            {Array.from({ length: 9 }, (_, k) => <span key={k} className="anim-wave w-1.5 rounded-full bg-brand-sky" style={{ animationDelay: `${k * 0.12}s` }} />)}
          </div>
          <p className="mt-3 text-[15px] font-semibold text-white">Connected · <span className="tabular-nums">01:52</span></p>
        </div>
      );
    case 2:
      return (
        <div className={box}>
          <ul className="grid w-52 gap-2.5">
            {["Condition", "Timeline", "Motivation", "Asking price"].map((t, k) => (
              <li key={t} className="flex items-center gap-3 rounded-xl bg-white/10 px-3 py-2 text-[15px] text-white">
                <span className="anim-pop grid h-6 w-6 place-items-center rounded-full bg-brand-green text-navy-900" style={{ animationDelay: `${0.3 + k * 0.5}s` }}><Check className="h-4 w-4" /></span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      );
    case 3:
      return (
        <div className={box}>
          <div className="w-56 rounded-2xl bg-white p-4 text-navy-900 shadow-lg">
            <p className="text-[13px] font-bold">CRM record</p>
            {["Owner", "Property", "Timeline", "Price"].map((f, k) => (
              <div key={f} className="mt-2 flex items-center gap-2 text-[12px]">
                <span className="w-16 text-body-muted">{f}</span>
                <span className="anim-fill h-2.5 flex-1 rounded bg-brand-blue/70" style={{ animationDelay: `${0.2 + k * 0.35}s` }} />
              </div>
            ))}
            <p className="anim-pop mt-3 flex items-center gap-1.5 text-[12px] font-semibold text-green-700 [animation-delay:1.9s]"><ShieldCheck className="h-4 w-4" /> Checked by your team</p>
          </div>
        </div>
      );
    case 4:
      return (
        <div className={box}>
          <div className="grid w-52 grid-cols-5 gap-1.5 rounded-xl bg-white/10 p-3">
            {Array.from({ length: 15 }, (_, k) =>
              k === 6 ? <span key={k} className="anim-pop h-6 rounded bg-brand-orange [animation-delay:.6s]" /> : <span key={k} className="h-6 rounded bg-white/15" />
            )}
          </div>
          <p className="anim-pop mt-4 text-[15px] font-semibold text-white [animation-delay:1s]">10:00 AM · Seller appointment</p>
        </div>
      );
    case 5:
      return (
        <div className={box}>
          <div className="flex w-56 items-center justify-between">
            {Array.from({ length: 6 }, (_, k) => (
              <span key={k} className="flex flex-1 items-center last:flex-none">
                <span className="anim-pop h-4 w-4 shrink-0 rounded-full bg-brand-green" style={{ animationDelay: `${0.2 + k * 0.3}s` }} />
                {k < 5 && <span className="anim-fill h-0.5 flex-1 bg-brand-green" style={{ animationDelay: `${0.35 + k * 0.3}s` }} />}
              </span>
            ))}
          </div>
          <div className="mt-2 flex w-56 justify-between text-[12px] text-white/60"><span>Wk 1</span><span>Wk 8</span></div>
          <p className="mt-4 text-[15px] font-semibold text-white">Every touch, on time</p>
        </div>
      );
    default:
      return (
        <div className={box}>
          <div className="relative w-48 rounded-xl bg-white p-4 text-navy-900 shadow-lg">
            <p className="text-[13px] font-bold">Purchase agreement</p>
            <span className="mt-2 block h-2 w-full rounded bg-mist-200" />
            <span className="mt-1.5 block h-2 w-4/5 rounded bg-mist-200" />
            <svg viewBox="0 0 120 30" className="mt-3 h-8 w-32"><path className="anim-sign" d="M2 22 C 15 2, 25 30, 38 14 S 60 4, 70 20 S 95 26, 118 8" fill="none" stroke="#1E3A8A" strokeWidth="2.5" strokeLinecap="round" /></svg>
            <span className="anim-pop absolute -right-3 -top-3 grid h-10 w-10 place-items-center rounded-full bg-brand-green text-navy-900 [animation-delay:1.6s]"><Check className="h-6 w-6" /></span>
          </div>
          {Array.from({ length: 10 }, (_, k) => (
            <span key={k} className="anim-confetti absolute top-2 h-2 w-1.5 rounded-sm" style={{ left: `${8 + k * 9}%`, background: ["#FF6A00", "#5BB8F5", "#4ADE80", "#FFA048"][k % 4], animationDelay: `${1.6 + (k % 5) * 0.12}s` }} />
          ))}
        </div>
      );
  }
}

