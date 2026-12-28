import { Check } from "lucide-react";
import Reveal from "../site/Reveal";
import DealCompare from "../site/DealCompare";

const OWN = ["Lead response and seller qualification", "Follow-up until there's a clear yes or no", "A clean, organized CRM", "Automation of the repeat steps", "Quality checks and regular reports"];
const KEEP = ["Your prices and offers", "Your seller and buyer relationships", "Your CRM and all your data", "The final say on every deal"];

// The flagship offer, then one example deal with and without it.
export default function Solution() {
  return (
    <>
      <section className="bg-light section">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <Reveal>
            <h2 className="h-section text-coal-900">Managed Real Estate Operations.</h2>
            <p className="lead mt-5 text-body-muted">We take over the work between a new lead and a qualified opportunity on your acquisitions team's desk.</p>
            <p className="mt-4 text-body-muted">One team is responsible for it, inside the tools and workflow you already have. Add marketing, outreach, back office or custom software when you need them.</p>
          </Reveal>
          <Reveal delay={80} className="grid overflow-hidden rounded-2xl sm:grid-cols-2">
            <div className="bg-deep-alt p-7 sm:p-8">
              <h3 className="text-[24px]">What we run</h3>
              <ul className="mt-5 grid gap-3.5">{OWN.map((x) => <li key={x} className="flex gap-3 leading-snug"><Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" aria-hidden />{x}</li>)}</ul>
            </div>
            <div className="bg-mist-100 p-7 sm:p-8">
              <h3 className="text-[24px] text-coal-900">What stays yours</h3>
              <ul className="mt-5 grid gap-3.5 text-coal-900">{KEEP.map((x) => <li key={x} className="flex gap-3 leading-snug"><Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-rust" aria-hidden />{x}</li>)}</ul>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="bg-deep-alt" aria-label="Example deal with and without Pro Agent VA">
        <DealCompare nextId="after-story" />
        <p className="wrap pb-12 text-center text-[15px] text-soft">Example deal with illustrative numbers. Results vary.</p>
      </section>
      <div id="after-story" tabIndex={-1} />
    </>
  );
}
