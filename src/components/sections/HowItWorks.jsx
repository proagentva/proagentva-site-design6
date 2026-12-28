import SectionHead from "../site/SectionHead";
import Reveal from "../site/Reveal";

const STEPS = [
  ["Discovery and audit", "We look at how leads, follow-up and tools work today, and where things slip."],
  ["Strategy and design", "We agree on what we'll run, the tools we'll use and the numbers we'll track."],
  ["Launch and run", "We set up the process, train the team on it and take over the daily work."],
  ["Report and improve", "You see the results regularly, and we fix what isn't working."],
];

export default function HowItWorks({ steps = STEPS, title = "How it works.", sub }) {
  return (
    <section id="how-it-works" className="bg-mist section scroll-mt-16">
      <div className="wrap">
        <SectionHead title={title} sub={sub} />
        <Reveal as="ol" className="steps mt-12" style={{ "--n": steps.length }}>
          {steps.map(([t, d], i) => (
            <li key={t}>
              <span className="steps-n" aria-hidden>{i + 1}</span>
              <h3 className="text-[23px] leading-tight text-coal-900">{t}</h3>
              <p className="mt-2 text-body-muted">{d}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
