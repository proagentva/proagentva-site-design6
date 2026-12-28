import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Briefcase, Check, Megaphone, PhoneCall } from "lucide-react";
import SectionHead from "../site/SectionHead";
import Reveal from "../site/Reveal";

const PILLARS = [
  {
    Icon: PhoneCall, title: "Acquisitions & Dispositions", goal: "Reach more sellers, then get the deal in front of buyers.", to: "/solutions", cta: "Never miss a follow-up",
    groups: [
      ["For sellers", ["Cold calling and texting", "Lead response and follow-up", "Seller qualification", "Lists and skip tracing", "Underwriting"]],
      ["For buyers", ["Cash buyers list, built and cleaned", "Deal blasts by text and email", "Calls to active buyers", "Offer tracking"]],
    ],
  },
  { Icon: Megaphone, title: "Marketing", goal: "More seller leads from every dollar.", to: "/marketing", cta: "Start getting leads", groups: [[null, ["Google and Meta ads", "Websites that convert", "SEO and AI search", "Social media"]]] },
  { Icon: Briefcase, title: "Back office", goal: "Clean records, without doing them yourself.", to: "/solutions", cta: "Find your system", groups: [[null, ["CRM management", "Transaction coordination", "Bookkeeping and invoicing", "Reports and KPIs"]]] },
];

// Three areas of work. The one you point at (or scroll to, on a phone) comes
// to the front and its services step forward.
export default function WhatWeRun() {
  const [active, setActive] = useState(0);
  const cards = useRef([]);
  useEffect(() => {
    if (window.matchMedia("(hover: hover) and (min-width: 1024px)").matches) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(+e.target.dataset.i)), { rootMargin: "-45% 0px -45% 0px" });
    cards.current.forEach((c) => c && io.observe(c));
    return () => io.disconnect();
  }, []);
  return (
    <section className="bg-mist overflow-hidden py-20 sm:py-24">
      <div className="wrap">
        <SectionHead title="One team runs it. You see the results." sub="Hand us one area or all three." />
        <Reveal className="svc-row mt-12 grid items-stretch gap-6 lg:grid-cols-[1.45fr_1fr_1fr]">
          {PILLARS.map((p, i) => (
            <article key={p.title} ref={(el) => (cards.current[i] = el)} data-i={i} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)} className={`svc ${active === i ? "on" : ""}`}>
              <span className="icon-tile"><p.Icon className="h-6 w-6" aria-hidden /></span>
              <h3 className="mt-5 text-[27px] leading-tight">{p.title}</h3>
              <p className="svc-goal mt-2 text-[18px] font-semibold leading-snug">{p.goal}</p>
              <div className={`mt-6 grid gap-x-5 gap-y-6 ${p.groups.length > 1 ? "sm:grid-cols-2" : ""}`}>
                {p.groups.map(([name, items], g) => (
                  <div key={g}>
                    {name && <p className="mb-2.5 text-[17px] font-bold">{name}</p>}
                    <ul className="grid gap-2">
                      {items.map((x, k) => <li key={x} className="svc-item" style={{ "--k": k + g * 2 }}><Check className="mt-[3px] h-5 w-5 shrink-0" aria-hidden />{x}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="mt-auto pt-7"><Link to={p.to} className={`btn w-full ${active === i ? "btn-primary" : "btn-outline"}`}>{p.cta}</Link></div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
