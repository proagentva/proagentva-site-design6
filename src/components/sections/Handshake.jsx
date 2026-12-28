import { useEffect, useRef, useState } from "react";
import { LogoMark } from "../site/Logo";

const N = 30;
const file = (set, i) => `/handshake/${set}${String(i).padStart(2, "0")}.webp`;

// A robot hand and a human hand come together as you scroll, shake, and the
// logo appears above them. Rendered frames, drawn to a canvas.
// To use photos instead, replace the files in public/handshake.
export default function Handshake({ onMet }) {
  const stage = useRef(null);
  const canvas = useRef(null);
  const [live, setLive] = useState(false);
  const [met, setMet] = useState(false);

  useEffect(() => onMet?.(met), [met, onMet]);
  useEffect(() => {
    const el = stage.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setMet(true); return; }
    const set = window.innerWidth < 640 ? "m" : "d";
    const ctx = canvas.current.getContext("2d");
    const [w, h] = set === "m" ? [800, 480] : [1700, 510];
    canvas.current.width = w;
    canvas.current.height = h;
    const frames = [];
    let raf = 0, cur = 0, drawn = -1, seen = false, loading = false, isMet = false, dead = false;
    const target = () => {
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      // 0 as the hands enter the screen, 1 a little before they reach the middle.
      return Math.max(0, Math.min(1, (vh * 0.95 - r.top) / (vh * 0.95 - (vh * 0.64 - r.height / 2))));
    };
    const tick = () => {
      raf = 0;
      const t = target() * (N - 1);
      cur += (t - cur) * 0.16;
      if (Math.abs(t - cur) < 0.05) cur = t;
      const i = Math.round(cur);
      if (i !== drawn && frames[i]) { ctx.clearRect(0, 0, w, h); ctx.drawImage(frames[i], 0, 0, w, h); drawn = i; }
      const now = i >= N - 1 ? true : i < N - 5 ? false : isMet;
      if (now !== isMet) { isMet = now; setMet(now); }
      if (seen && cur !== t) raf = requestAnimationFrame(tick);
    };
    const queue = () => { if (!raf && seen && drawn !== -2) raf = requestAnimationFrame(tick); };
    const load = async () => {
      loading = true;
      try {
        await Promise.all(Array.from({ length: N }, async (_, i) => { const im = new Image(); im.src = file(set, i); await im.decode(); frames[i] = im; }));
      } catch { if (!dead) setMet(true); return; } // keep the still picture
      if (dead) return;
      setLive(true);
      queue();
    };
    const near = new IntersectionObserver(([e]) => e.isIntersecting && !loading && load(), { rootMargin: "120% 0px" });
    const view = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (frames.length) queue(); });
    const onScroll = () => frames.length && queue();
    near.observe(el);
    view.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { dead = true; near.disconnect(); view.disconnect(); cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  return (
    <div ref={stage} className={`shake ${met ? "met" : ""}`} role="img" aria-label="A robot hand and a human hand shaking hands, with the Pro Agent VA logo above them">
      <div className="shake-hands">
        <picture className={live ? "opacity-0" : ""}>
          <source media="(max-width: 639px)" srcSet={file("m", N - 1)} />
          <img src={file("d", N - 1)} alt="" loading="lazy" />
        </picture>
        <canvas ref={canvas} aria-hidden />
      </div>
      <span className="shake-logo" aria-hidden><LogoMark className="h-[64%] w-[64%]" /></span>
    </div>
  );
}
