import { Link } from "react-router-dom";
import { ArrowRight, Megaphone, PhoneCall, Briefcase, Code2 } from "lucide-react";
import SectionHead from "../site/SectionHead";
import Reveal from "../site/Reveal";

const PILLARS = [
  { Icon: PhoneCall, title: "Acquisition operations", grad: "#2563EB,#5BB8F5", items: ["Inbound lead response", "Cold calling and texting", "Lead qualification", "Appointment setting", "Data, lists and skip tracing"] },
  { Icon: Megaphone, title: "Marketing and growth", grad: "#7C3AED,#2563EB", items: ["Google and PPC ads", "Meta ads", "Websites and SEO", "Content and social", "Tracking and reporting"] },
  { Icon: Briefcase, title: "Back office", grad: "#0891B2,#22C55E", items: ["Admin and inbox", "Transaction coordination", "Bookkeeping", "CRM management", "SOPs and documentation"] },
];

export default function WhatWeRun() {
  return (
    <section className="bg-light py-24">
      <div className="wrap">
        <SectionHead kicker="What we run" title="One team for everything behind your deals." sub="Choose one area or hand us all of it. Either way, it runs as one system with one point of contact." />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={i * 80} className="card p-8">
              <span className="grid h-14 w-14 place-items-center rounded-2xl text-white" style={{ background: `linear-gradient(135deg,${p.grad})` }}><p.Icon className="h-7 w-7" /></span>
              <h3 className="mt-5 text-[23px] text-navy-900">{p.title}</h3>
              <ul className="mt-4 grid gap-2.5">{p.items.map((x) => <li key={x} className="text-[17px] text-body-muted">{x}</li>)}</ul>
            </Reveal>
          ))}
        </div>
        <Reveal className="bg-deep-alt mt-6 grid items-center gap-8 overflow-hidden rounded-[28px] p-8 sm:p-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <span className="grid h-14 w-14 place-items-center rounded-2xl text-white" style={{ background: "linear-gradient(135deg,#FF6A00,#FFA048)" }}><Code2 className="h-7 w-7" /></span>
            <h3 className="mt-5 text-[30px] font-extrabold leading-tight sm:text-[36px]">We build the tools your operation runs on.</h3>
            <p className="mt-3 text-[18px] text-soft">Not just automations — proper internal apps built around how your business works. Our own CRM Pro and Get ARV started this way.</p>
            <Link to="/custom-tools" className="btn btn-primary mt-7">See custom tools <ArrowRight className="h-5 w-5" /></Link>
          </div>
          <div className="grid gap-3">
            {[["CRM Pro", "Our CRM for real estate operations"], ["Get ARV", "AI-powered property underwriting"], ["Your tool", "Built for your workflow"]].map(([n, d], i) => (
              <div key={n} className={`glass flex items-center gap-4 rounded-2xl p-4 ${i === 2 ? "border-dashed" : ""}`}>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10 text-[15px] font-bold">{n.split(" ").map((w) => w[0]).join("")}</span>
                <span><span className="block text-[17px] font-bold">{n}</span><span className="block text-[15px] text-soft">{d}</span></span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
