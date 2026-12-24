import { createElement, useEffect } from "react";

// Loads the deal-flow animation (public/deal-flow.js) and renders it as a
// slideshow: 3 seconds a step, arrows, swipe, pause on hover, stop at the end.
export default function DealFlow({ interval = 3000 }) {
  useEffect(() => {
    if (customElements.get("pa-deal-flow") || document.querySelector("script[data-pa-deal-flow]")) return;
    const s = document.createElement("script");
    s.src = "/deal-flow.js";
    s.dataset.paDealFlow = "";
    s.onerror = () => s.remove();
    document.head.appendChild(s);
  }, []);
  return createElement(
    "pa-deal-flow",
    { mode: "slideshow", interval: String(interval), "audit-href": "/free-audit" },
    "Ads, calls, texts and emails feed your CRM. The seller gets an instant reply. We call to qualify the lead, compare nearby sales, get the offer signed, market the property to buyers and coordinate closing through payment."
  );
}
