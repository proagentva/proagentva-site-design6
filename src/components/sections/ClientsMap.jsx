import Reveal from "../site/Reveal";
import UsMap from "../site/UsMap";
import { CLIENTS, STATS } from "@/content/proof";

// Confirmed experience, client names and the states we've worked in.
export default function ClientsMap() {
  return (
    <section className="bg-light section">
      <div className="wrap">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <h2 className="h-section text-coal-900">Built inside U.S. real estate operations.</h2>
            <dl className="mt-8 grid gap-5">
              {STATS.map((s) => (
                <div key={s.label} className="grid grid-cols-[128px_1fr] items-center gap-4 border-t border-mist-200 pt-5 sm:grid-cols-[150px_1fr]">
                  <dt className="order-2 leading-snug text-body-muted">{s.label}</dt>
                  <dd className="text-[34px] font-extrabold leading-none tracking-[-0.04em] text-coal-900 sm:text-[40px]">{s.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={100}><UsMap /></Reveal>
        </div>
        <ul className="mt-12 grid gap-x-8 border-t border-mist-200 sm:grid-cols-2 lg:grid-cols-4" aria-label="Clients we've worked with">
          {CLIENTS.map((c) => <li key={c} className="flex min-h-[64px] items-center border-b border-mist-200 py-3 text-[18px] font-bold leading-tight tracking-[-0.015em] text-coal-800 lg:border-0">{c}</li>)}
        </ul>
      </div>
    </section>
  );
}
