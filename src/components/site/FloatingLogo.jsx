import { useEffect, useRef } from "react";
import iconColor from "@/assets/brand/icon-color.webp";

const LAYERS = 9; // stacked copies give the flat logo real depth when it turns

// After the hero, the ProAgent logo comes out of the slideshow and travels down
// the page, stopping at each element marked data-dock (centre of the apps
// circle, the footer, …). Desktop only; off for reduced motion.
export default function FloatingLogo() {
  const el = useRef(null);
  const spin = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const root = document.documentElement;
    let raf = 0;
    let docks = [];

    const measure = () => {
      const maxC = root.scrollHeight - window.innerHeight / 2;
      const minC = window.innerHeight / 2;
      docks = [...document.querySelectorAll("[data-dock]")].map((d) => {
        const r = d.getBoundingClientRect();
        const y = r.top + window.scrollY + r.height / 2;
        return {
          x: r.left + r.width / 2,
          y,
          key: Math.min(Math.max(y, minC), maxC),
          size: Number(d.dataset.size) || r.width || 80,
          opacity: d.dataset.dock === "start" ? 0 : 1,
        };
      });
      // keys must increase for interpolation
      for (let i = 1; i < docks.length; i++) docks[i].key = Math.max(docks[i].key, docks[i - 1].key + 1);
    };

    const ease = (t) => {
      const u = Math.min(1, Math.max(0, (t - 0.2) / 0.6)); // hold at each dock
      return u * u * (3 - 2 * u);
    };

    const draw = () => {
      raf = 0;
      const node = el.current;
      if (!node || docks.length < 2) return;
      const c = window.scrollY + window.innerHeight / 2;
      let k = 0;
      while (k < docks.length - 2 && c > docks[k + 1].key) k++;
      const a = docks[k];
      const b = docks[k + 1];
      const raw = Math.min(1, Math.max(0, (c - a.key) / (b.key - a.key)));
      const t = ease(raw);
      const x = a.x + (b.x - a.x) * t;
      const y = a.y + (b.y - a.y) * t - window.scrollY;
      const size = a.size + (b.size - a.size) * t;
      const op = c < a.key ? a.opacity : a.opacity + (b.opacity - a.opacity) * Math.min(1, Math.max(0, (raw - 0.12) * 3));
      const lift = Math.sin(Math.PI * t);
      let hide = 1;
      for (const z of document.querySelectorAll("[data-float-hide]")) {
        const r = z.getBoundingClientRect();
        const vh = window.innerHeight;
        const overlap = Math.min(r.bottom, vh) - Math.max(r.top, 0);
        if (overlap > vh * 0.25) hide = Math.min(hide, Math.max(0, 1 - (overlap - vh * 0.25) / (vh * 0.25)));
      }
      node.style.width = node.style.height = `${size}px`;
      node.style.opacity = (op * hide).toFixed(3);
      node.style.transform = `translate3d(${x - size / 2}px, ${y - size / 2 - lift * 30}px, 0)`;
      spin.current.style.transform = `rotateY(${t * 360}deg) rotateX(${lift * 18}deg) scale(${1 + lift * 0.15})`;
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(draw); };
    const onResize = () => { measure(); queue(); };

    const start = () => {
      if (!mq.matches) {
        root.classList.remove("has-float");
        if (el.current) el.current.style.display = "none";
        return;
      }
      el.current.style.display = "";
      root.classList.add("has-float");
      measure();
      queue();
    };
    start();
    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", onResize);
    mq.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", onResize);
      mq.removeEventListener("change", start);
      root.classList.remove("has-float");
    };
  }, []);

  return (
    <div ref={el} className="float-logo" aria-hidden style={{ display: "none", opacity: 0 }}>
      <span className="glow" />
      <span ref={spin} className="spin">
        {Array.from({ length: LAYERS }, (_, i) => (
          <img
            key={i}
            src={iconColor}
            alt=""
            draggable={false}
            style={{
              transform: `translateZ(${(i - (LAYERS - 1)) * 1.4}px)`,
              filter: i === LAYERS - 1 ? "drop-shadow(0 12px 18px rgba(0,0,0,.45))" : `brightness(${0.35 + (i / LAYERS) * 0.45})`,
            }}
          />
        ))}
      </span>
    </div>
  );
}
