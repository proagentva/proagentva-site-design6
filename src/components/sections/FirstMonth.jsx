import SectionHead from "../site/SectionHead";
import Reveal from "../site/Reveal";

const STEPS = [
  ["Week 1", "Setup", "We get into your CRM and dialer, agree on the script and load your list."],
  ["Week 2", "First calls", "Your caller starts. You can listen to the recordings from day one."],
  ["Every week", "Your report", "Prospects called, qualified leads and what happens next."],
  ["Day 30", "First review", "We go through the numbers together and check them against the guarantee."],
];
const REPORT = [["Prospects called", "2,500"], ["Qualified leads", "10"], ["Follow-ups booked", "26"]];

// What a new client can expect, with an example of the weekly report.
export default function FirstMonth() {
  return (
    <section className="bg-light py-20 sm:py-24">
      <div className="wrap">
        <SectionHead title="Your first 30 days." sub="You'll know what's happening from the first week." />
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <Reveal as="ol" className="month">
            {STEPS.map(([when, t, d], i) => (
              <li key={t} style={{ "--i": i }}>
                <span className="month-dot" aria-hidden />
                <p className="text-[17px] font-semibold text-brand-rust">{when}</p>
                <h3 className="text-[25px] leading-tight text-coal-900">{t}</h3>
                <p className="mt-1.5 text-body-muted">{d}</p>
              </li>
            ))}
          </Reveal>
          <Reveal delay={120} className="bg-deep-alt self-start rounded-2xl p-7 sm:p-9">
            <h3 className="text-[25px]">Your weekly report</h3>
            <p className="text-soft">Example for one caller</p>
            <dl className="mt-6 grid gap-1">
              {REPORT.map(([k, n]) => <div key={k} className="flex items-baseline justify-between gap-4 border-t border-white/15 py-3.5"><dt className="text-soft">{k}</dt><dd className="text-[32px] font-extrabold leading-none tracking-[-0.03em]">{n}</dd></div>)}
            </dl>
            <div className="mt-4 border-t border-white/15 pt-5">
              <p className="flex justify-between gap-4 font-semibold"><span>Toward the 40-lead guarantee</span><span>10 of 40</span></p>
              <div className="mt-3 h-3 overflow-hidden rounded-full bg-white/15"><div className="growbar h-full w-1/4 rounded-full bg-gradient-to-r from-brand-orange to-[#FF9C66]" style={{ "--d": "300ms" }} /></div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
