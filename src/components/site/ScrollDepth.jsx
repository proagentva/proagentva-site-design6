import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { trackEvent } from "@/lib/analytics";

// Reports how far people scroll (25/50/75/100%) so we can see what gets read.
export default function ScrollDepth() {
  const { pathname } = useLocation();
  useEffect(() => {
    const sent = new Set();
    const on = () => {
      const h = document.documentElement;
      const pct = ((h.scrollTop + window.innerHeight) / h.scrollHeight) * 100;
      for (const m of [25, 50, 75, 100]) {
        if (pct >= m - 1 && !sent.has(m)) {
          sent.add(m);
          trackEvent("scroll_depth", { percent: m, page: pathname });
        }
      }
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [pathname]);
  return null;
}
