import { useEffect, useRef, useState } from "react";
import { LogoMark } from "../site/Logo";

// Rendered frames in public/handshake (d- desktop, m- phone):
// r and h are each arm on its own, g00-g21 the grip closing, s00-s12 the shake
// from lowest to highest.
const GRIP = 22;
const SHAKE = 13;
const pad = (n) => String(n).padStart(2, "0");
const NAMES = ["r", "h", ...Array.from({ length: GRIP }, (_, i) => `g${pad(i)}`), ...Array.from({ length: SHAKE }, (_, i) => `s${pad(i)}`)];
const file = (set, name) => `/handshake/${set}-${name}.webp`;

const CLOSE_MS = 1250; // arms slide in and the grip closes, one continuous move
const SHAKE_MS = 1300;
const LOGO_AT = 0.55; // how far the grip has closed when the logo pops up

// A robot arm and a human arm slide in, clasp and shake. It plays by itself
// when the section comes into view, and again if you leave and come back.
export default function Handshake({ onMet }) {
  const stage = useRef(null);
  const canvas = useRef(null);
  const [live, setLive] = useState(false);
  const [met, setMet] = useState(false);

  useEffect(() => onMet?.(met), [met, onMet]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setMet(true); return; }
    const phone = window.innerWidth < 640;
    const [w, h] = phone ? [800, 480] : [1760, 528];
    const slide = w * (phone ? 0.42 : 0.38); // travel before the hands touch
    const close = (phone ? 0.16 : 0.082) * w; // travel while the grip closes
    const ctx = canvas.current.getContext("2d");
    canvas.current.width = w;
    canvas.current.height = h;
    const img = {};
    let raf = 0, ready = false, loading = false, inView = false, played = false, dead = false;

    const draw = (name, dx = 0) => ctx.drawImage(img[name], dx, 0, w, h);
    const play = () => {
      played = true;
      setLive(true);
      const t0 = performance.now();
      let logo = false;
      const tick = (now) => {
        const t = now - t0;
        ctx.clearRect(0, 0, w, h);
        if (t < CLOSE_MS) {
          const travelled = (1 - Math.pow(1 - Math.max(0, t) / CLOSE_MS, 2.4)) * (slide + close);
          if (travelled < slide) {
            ctx.globalAlpha = Math.min(1, Math.max(0, t) / 180);
            draw("h", slide - travelled);
            draw("r", travelled - slide);
            ctx.globalAlpha = 1;
          } else {
            const u = (travelled - slide) / close;
            draw(`g${pad(Math.min(GRIP - 1, Math.round(u * (GRIP - 1))))}`);
            if (!logo && u >= LOGO_AT) { logo = true; setMet(true); }
          }
        } else {
          // Two firm shakes that settle back to rest.
          const s = Math.min(1, (t - CLOSE_MS) / SHAKE_MS);
          const y = Math.sin(s * Math.PI * 4.4) * Math.pow(1 - s, 1.25);
          const mid = (SHAKE - 1) / 2;
          draw(`s${pad(Math.round(mid + mid * y))}`);
          if (!logo) { logo = true; setMet(true); }
          if (s >= 1) return;
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const start = () => ready && inView && !played && play();
    const load = async () => {
      loading = true;
      try {
        await Promise.all(NAMES.map(async (n) => { const im = new Image(); im.src = file(phone ? "m" : "d", n); await im.decode(); img[n] = window.createImageBitmap ? await createImageBitmap(im) : im; }));
      } catch { if (!dead) setMet(true); return; } // the still picture stays
      if (dead) return;
      ready = true;
      if (!inView) setLive(true); // hide the still so the arms can enter
      start();
    };
    const near = new IntersectionObserver(([e]) => e.isIntersecting && !loading && load(), { rootMargin: "200% 0px" });
    const view = new IntersectionObserver(([e]) => {
      inView = e.intersectionRatio >= 0.4;
      if (inView) start();
      else if (!e.isIntersecting && ready) { cancelAnimationFrame(raf); played = false; ctx.clearRect(0, 0, w, h); setMet(false); }
    }, { threshold: [0, 0.4] });
    near.observe(stage.current);
    view.observe(stage.current);
    return () => { dead = true; near.disconnect(); view.disconnect(); cancelAnimationFrame(raf); Object.values(img).forEach((b) => b.close?.()); };
  }, []);

  return (
    <div ref={stage} className={`shake ${met ? "met" : ""}`} role="img" aria-label="A robot hand and a human hand shaking hands, with the Pro Agent VA logo above them">
      <div className="shake-hands">
        <picture className={live ? "opacity-0" : ""}>
          <source media="(max-width: 639px)" srcSet={file("m", `g${GRIP - 1}`)} />
          <img src={file("d", `g${GRIP - 1}`)} alt="" loading="lazy" />
        </picture>
        <canvas ref={canvas} aria-hidden />
      </div>
      <span className="shake-logo" aria-hidden><LogoMark className="h-[64%] w-[64%]" /></span>
    </div>
  );
}
