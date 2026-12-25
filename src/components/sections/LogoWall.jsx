import Reveal from "../site/Reveal";
import UsMap from "../site/UsMap";
import { US_STATES } from "@/content/usMap";

const CLIENTS = US_STATES.filter((s) => s.a);

// Client logos beside a map of the states our clients are in.
export default function LogoWall() {
  return (
    <section className="bg-light py-20">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
        <Reveal>
          <p className="mb-3 text-[16px] font-semibold text-brand-orange">Where our clients are</p>
          <h2 className="h-section text-navy-900">Trusted by real estate teams in {CLIENTS.length} states.</h2>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="flex h-20 items-center justify-center rounded-2xl border-2 border-dashed border-[#FF8A1F]/70 bg-[#FF8A1F]/5 text-[14px] font-semibold text-[#C2410C]">
                Client logo {i + 1}
              </div>
            ))}
          </div>
          <p className="mt-3 text-[14px] text-body-muted">Placeholder — client logos go here once each client approves.</p>
        </Reveal>
        <Reveal delay={100} className="card p-5 sm:p-8">
          <UsMap variant="light" />
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Client states">
            {CLIENTS.map((s) => (
              <li key={s.a} className="chip bg-mist-100 text-navy-800"><span className="h-2 w-2 rounded-full bg-brand-orange" aria-hidden />{s.n}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
