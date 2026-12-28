import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { LogoMark } from "../site/Logo";
import ToolBadge from "../site/ToolBadge";
import Reveal from "../site/Reveal";
import OurApps from "./OurApps";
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
    <section className="bg-deep section overflow-hidden" aria-labelledby="orbit-title">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <h2 id="orbit-title" className="h-section">We work inside the tools you already use.</h2>
          <p className="lead mt-4 text-soft">Keep your CRM, dialer and data. We connect them, automate the steps between them and build what's missing.</p>
          <Link to="/tools" className="btn btn-ghost mt-8">See the tools we know</Link>
        </Reveal>
        <div className="relative mx-auto aspect-square w-full max-w-[600px]" aria-label={`Tools we work in: ${NAMES.join(", ")}`} role="img">
          <div aria-hidden className="absolute inset-[2%] rounded-full border border-white/15" />
          <div aria-hidden className="absolute inset-[26%] rounded-full border border-white/15" />
          <div aria-hidden className="absolute inset-[26%] rounded-full bg-[radial-gradient(circle,rgba(255,106,43,.42),transparent_68%)]" />
          <div className="absolute inset-[38%] grid place-items-center rounded-full bg-white"><LogoMark className="h-[62%] w-[62%]" /></div>
          <div aria-hidden className="hidden sm:block">{ring(INNER, 0, 24, false)}{ring(OUTER, INNER, 48, true)}</div>
          <div aria-hidden className="sm:hidden">{ring(6, INNER, 35, true, "sm")}</div>
        </div>
      </div>
      <div className="wrap mt-16 sm:mt-20"><OurApps /></div>
    </section>
  );
}
