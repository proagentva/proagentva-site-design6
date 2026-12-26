import Reveal from "../site/Reveal";
import UsMap from "../site/UsMap";
import { CLIENTS } from "@/content/proof";

// Client names beside a map of the states we've worked in. Logo files can
// replace the names later.
export default function ClientsMap() {
  return (
    <section className="bg-light py-20 sm:py-24">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <h2 className="h-section text-coal-900">We’ve worked with real estate teams in 10 states.</h2>
          <ul className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {CLIENTS.map((c) => <li key={c} className="flex min-h-[72px] items-center border-t border-mist-200 py-3 text-[20px] font-bold leading-tight tracking-[-0.02em] text-coal-800">{c}</li>)}
          </ul>
        </Reveal>
        <Reveal delay={100}><UsMap /></Reveal>
      </div>
    </section>
  );
}
