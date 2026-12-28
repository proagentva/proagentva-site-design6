import { Link } from "react-router-dom";
import { Database, FileText, Globe, LayoutDashboard, MessageSquareText, Phone, Route, UserRound } from "lucide-react";
import SectionHead from "@/components/site/SectionHead";
import Reveal from "@/components/site/Reveal";
import HowItWorks from "@/components/sections/HowItWorks";
import { APPS } from "@/content/tools";
import ServicePage from "./ServicePage";

const STEPS = [
  ["Find the bottleneck", "We watch how the work happens today and find the step that costs you the most time."],
  ["Design the fix", "You see the screens and the workflow, and approve them before we build."],
  ["Build it", "We build in small pieces, so you can try each part early."],
  ["Test with your team", "The people who'll use it try it on real work. We fix what gets in their way."],
  ["Support it", "We keep it running, fix problems and add features as your business changes."],
];
const IN = [[Phone, "Phone call"], [Globe, "Website form"], [MessageSquareText, "Text message"]];
const OUT = [[UserRound, "Right person", "Gets the lead with the notes"], [Database, "CRM", "Record created, no retyping"], [LayoutDashboard, "Dashboard", "You see it as it happens"]];
const BUILDS = [
  ["Deal calculators", "Price offers the same way every time."],
  ["Buyer and client portals", "People find their own answers and documents."],
  ["Owner dashboards", "Leads, deals and spend on one screen."],
  ["Transaction trackers", "Every deadline and document, by deal."],
];

const Node = ({ Icon, title, text }) => (
  <li className="flex items-center gap-4 rounded-xl border border-white/15 bg-white/[.06] p-4"><Icon className="h-6 w-6 shrink-0 text-brand-orange" aria-hidden /><span className="font-semibold leading-snug">{title}{text && <span className="block text-[16px] font-normal text-soft">{text}</span>}</span></li>
);

export default function Technology() {
  return (
    <ServicePage slug="technology" cta={{ title: "Doing something by hand that software should do?", sub: "Show us in a free audit. We'll tell you honestly whether it's worth building." }}>
      <section className="bg-deep section">
        <div className="wrap">
          <SectionHead dark title="An example: one lead, sent to the right place." sub="Leads arrive in different ways. Custom routing sends each one to the right person and saves the details once." />
          <Reveal className="mt-12 grid items-center gap-6 lg:grid-cols-[1fr_60px_1fr_60px_1.15fr]">
            <ul className="grid gap-3" aria-label="How leads arrive">{IN.map(([Icon, t]) => <Node key={t} Icon={Icon} title={t} />)}</ul>
            <span className="route-line hidden lg:block" aria-hidden />
            <div className="rounded-2xl bg-white p-6 text-coal-900"><Route className="h-8 w-8 text-brand-rust" aria-hidden /><h3 className="mt-3 text-[24px]">Your lead router</h3><p className="mt-1.5 text-body-muted">Checks for duplicates, reads the details and follows your rules on who gets what.</p></div>
            <span className="route-line hidden lg:block" aria-hidden />
            <ul className="grid gap-3" aria-label="Where leads go">{OUT.map(([Icon, t, d]) => <Node key={t} Icon={Icon} title={t} text={d} />)}</ul>
          </Reveal>
        </div>
      </section>
      <HowItWorks steps={STEPS} title="How we build." sub="No surprises at the end. You see it, try it and approve it along the way." />
      <section className="bg-light section">
        <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-[32px] leading-tight text-coal-900 sm:text-[38px]">What a custom build can be</h2>
            <p className="mt-3 text-body-muted">Made for one business, around one process.</p>
            <ul className="mt-6">{BUILDS.map(([t, d]) => <li key={t} className="flex gap-4 border-t border-mist-200 py-4"><FileText className="mt-1 h-5 w-5 shrink-0 text-brand-rust" aria-hidden /><span><span className="block font-bold text-coal-900">{t}</span><span className="text-body-muted">{d}</span></span></li>)}</ul>
          </div>
          <div>
            <h2 className="text-[32px] leading-tight text-coal-900 sm:text-[38px]">Products we've already built</h2>
            <p className="mt-3 text-body-muted">Our own apps for real estate teams. Free to use while you work with us.</p>
            <div className="mt-6 grid gap-4">{APPS.map((a) => <div key={a.name} className="rounded-2xl bg-coal-900 p-6 text-white"><h3 className="text-[27px]">{a.name}</h3><p className="mt-1 text-soft">{a.text}</p></div>)}</div>
            <Link to="/tools" className="link mt-6 inline-flex min-h-[44px] items-center text-coal-900">See the other tools we work in</Link>
          </div>
        </div>
      </section>
    </ServicePage>
  );
}
