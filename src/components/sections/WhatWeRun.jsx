import { Link } from "react-router-dom";
import { Briefcase, Megaphone, PhoneCall } from "lucide-react";
import SectionHead from "../site/SectionHead";
import Reveal from "../site/Reveal";

const PILLARS = [
  { Icon: PhoneCall, title: "Acquisitions", goal: "More leads reached, more appointments booked.", items: ["Lead response and follow-up", "Cold calling and texting", "Seller qualification", "Lists and skip tracing"], to: "/solutions", cta: "Find your system" },
  { Icon: Megaphone, title: "Marketing", goal: "More seller leads from every dollar.", items: ["Google and Meta ads", "Websites that convert", "SEO and AI search", "Social media"], to: "/marketing", cta: "See marketing" },
  { Icon: Briefcase, title: "Back office", goal: "Clean records, without doing them yourself.", items: ["CRM management", "Transaction coordination", "Bookkeeping and invoicing", "Reports and KPIs"], to: "/solutions", cta: "Find your system" },
];

export default function WhatWeRun() {
  return (
    <section className="bg-mist py-20 sm:py-24">
      <div className="wrap">
        <SectionHead title="One team runs it. You see the results." sub="Hand us one area or all three." />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={i * 80} className="card flex flex-col p-7">
              <span className="icon-tile"><p.Icon className="h-6 w-6" aria-hidden /></span>
              <h3 className="mt-5 text-[26px] text-coal-900">{p.title}</h3>
              <p className="mt-1.5 text-[18px] font-semibold leading-snug text-brand-rust">{p.goal}</p>
              <ul className="mt-5 grid gap-2 text-body-muted">{p.items.map((x) => <li key={x}>{x}</li>)}</ul>
              <Link to={p.to} className="link mt-auto inline-flex min-h-[44px] items-center self-start pt-6 text-coal-900">{p.cta}</Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
