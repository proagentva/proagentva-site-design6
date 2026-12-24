import { useEffect, useRef, useState } from "react";
import Dock from "../site/Dock";

const TEXT = "Most real estate businesses don't have a lead problem. They have an operations problem: missed calls, slow follow-up, messy CRMs and nobody owning the numbers.";

// Words light up as the section scrolls past (Outcrowd style).
export default function StatementReveal() {
  const ref = useRef(null);
  const [p, setP] = useState(1);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const on = () => {
      const r = ref.current.getBoundingClientRect();
      const vh = window.innerHeight;
      setP(Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35))));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const words = TEXT.split(" ");
  return (
    <section className="bg-mist py-24 sm:py-32">
      <div className="wrap">
        <div className="mb-10 hidden justify-center lg:flex"><Dock size={96} /></div>
        <p ref={ref} className="word-reveal mx-auto max-w-4xl text-center text-[30px] font-bold leading-[1.3] tracking-tight sm:text-[44px]" aria-label={TEXT}>
          {words.map((w, i) => (
            <span key={i} aria-hidden style={{ color: i / words.length < p ? "#0F1D4A" : "#B8C3E3" }}>{w} </span>
          ))}
        </p>
      </div>
    </section>
  );
}
