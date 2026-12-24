import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { LogoMark } from "../site/Logo";
import ToolBadge from "../site/ToolBadge";
import Reveal from "../site/Reveal";
import { TOOLS } from "@/content/tools";

const INNER = 5;
const OUTER = 7;
const NAMES = TOOLS.map((t) => t.name);

// ProAgent in the middle, the tools we work in circling it. A few slots swap to
// a different tool every couple of seconds, so every tool gets its turn.
export default function AppsOrbit() {
  const [slots, setSlots] = useState(() => NAMES.slice(0, INNER + OUTER));
  const [out, setOut] = useState(-1);
  const next = useRef(INNER + OUTER);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      const slot = Math.floor(Math.random() * (INNER + OUTER));
      setOut(slot);
      setTimeout(() => {
        setSlots((s) => {
          const shown = new Set(s);
          let n = next.current;
          for (let k = 0; k < NAMES.length && shown.has(NAMES[n % NAMES.length]); k++) n++;
          next.current = n + 1;
          const copy = [...s];
          copy[slot] = NAMES[n % NAMES.length];
          return copy;
        });
        setOut(-1);
      }, 500);
    }, 1800);
    return () => clearInterval(id);
  }, []);

  const ring = (count, offset, radius, rev, size) => (
    <div className={`orbit-ring absolute inset-0 ${rev ? "rev" : ""}`}>
      {Array.from({ length: count }, (_, k) => {
        const idx = offset + k;
        const a = (k / count) * Math.PI * 2 - Math.PI / 2;
        return (
          <div key={idx} className="orbit-item absolute" style={{ left: `${50 + radius * Math.cos(a)}%`, top: `${50 + radius * Math.sin(a)}%`, translate: "-50% -50%" }}>
            <div className={`pop ${out === idx ? "out" : ""}`}><ToolBadge name={slots[idx]} size={size} /></div>
          </div>
        );
      })}
    </div>
  );

  return (
    <section className="bg-deep relative overflow-hidden py-24" aria-labelledby="orbit-title">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <p className="mb-3 text-[16px] font-semibold text-brand-amber">Your stack, our expertise</p>
          <h2 id="orbit-title" className="h-section">Any tool you use, we already know it.</h2>
          <p className="lead mt-5 text-soft">Your CRM, dialer, data and marketing tools stay exactly as they are. We plug in from day one — and if you use something new, we learn it at our cost.</p>
          <Link to="/tools" className="btn btn-primary mt-8">See every tool we work in <ArrowRight className="h-5 w-5" /></Link>
          <p className="mt-6 text-[14px] text-soft">Tool names and logos belong to their owners. Logos will replace the name badges.</p>
        </Reveal>
        <div className="relative mx-auto aspect-square w-full max-w-[600px] overflow-visible px-2" aria-label={`Tools we work in: ${NAMES.join(", ")}`} role="img">
          <div aria-hidden className="absolute inset-[6%] rounded-full border border-white/10" />
          <div aria-hidden className="absolute inset-[24%] rounded-full border border-white/10" />
          <div aria-hidden className="orbit-glow absolute inset-[34%] rounded-full bg-[radial-gradient(circle,rgba(255,106,0,.45),rgba(37,99,235,.25)_45%,transparent_70%)] blur-xl" />
          <div className="absolute inset-[38%] grid place-items-center rounded-full border border-white/20 bg-white shadow-[0_0_80px_rgba(255,106,0,.35)]">
            <LogoMark className="float-hide h-[62%] w-[62%] transition-opacity" />
            <span data-dock="" data-size="" className="dock absolute inset-[19%]" aria-hidden />
          </div>
          <div aria-hidden className="hidden sm:block">
            {ring(INNER, 0, 26, false)}
            {ring(OUTER, INNER, 44, true)}
          </div>
          <div aria-hidden className="sm:hidden">
            {ring(4, 0, 29, false, "sm")}
            {ring(6, INNER, 42, true, "sm")}
          </div>
        </div>
      </div>
    </section>
  );
}
