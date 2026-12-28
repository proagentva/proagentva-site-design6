import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import SectionHead from "../site/SectionHead";
import Reveal from "../site/Reveal";
import { SERVICES } from "@/content/services";

// Operations, Growth and Technology. The card you point at (or scroll to, on a
// phone) comes to the front.
export default function ServiceCards({ head = true }) {
  const [active, setActive] = useState(0);
  const cards = useRef([]);
  useEffect(() => {
    if (window.matchMedia("(hover: hover) and (min-width: 1024px)").matches) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(+e.target.dataset.i)), { rootMargin: "-45% 0px -45% 0px" });
    cards.current.forEach((c) => c && io.observe(c));
    return () => io.disconnect();
  }, []);
  return (
    <section className="bg-mist section overflow-hidden">
      <div className="wrap">
        {!head && <h2 className="sr-only">Our services</h2>}
        {head && <SectionHead title="Three services. One accountable team." sub="Start with the one that's costing you the most, and add the others when you're ready." />}
        <Reveal className={`svc-row grid items-stretch gap-6 lg:grid-cols-3 ${head ? "mt-12" : ""}`}>
          {SERVICES.map((p, i) => (
            <article key={p.slug} ref={(el) => (cards.current[i] = el)} data-i={i} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} className={`svc ${active === i ? "on" : ""}`}>
              <span className="icon-tile"><p.Icon className="h-6 w-6" aria-hidden /></span>
              <h3 className="mt-5 text-[30px] leading-tight">{p.name}</h3>
              <p className="svc-goal mt-2 text-[18px] font-semibold leading-snug">{p.outcome}</p>
              <ul className="mt-6 grid gap-2">
                {p.card.map((x, k) => <li key={x} className="svc-item" style={{ "--k": k }}><Check className="mt-[3px] h-5 w-5 shrink-0" aria-hidden />{x}</li>)}
              </ul>
              <div className="mt-auto pt-7"><Link to={`/services/${p.slug}`} className={`btn w-full ${active === i ? "btn-ghost" : "btn-outline"}`}>Explore {p.name}</Link></div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
