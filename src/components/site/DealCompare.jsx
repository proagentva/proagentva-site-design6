import { createElement, useEffect } from "react";

// Loads the side-by-side deal comparison (public/deal-compare.js): one example
// lead followed from intake to closing, without and with ProAgent VA.
export default function DealCompare({ nextId = "after-story" }) {
  useEffect(() => {
    if (customElements.get("pa-deal-compare") || document.querySelector("script[data-pa-deal-compare]")) return;
    const s = document.createElement("script");
    s.src = "/deal-compare.js";
    s.dataset.paDealCompare = "";
    s.onerror = () => s.remove();
    document.head.appendChild(s);
  }, []);
  return createElement(
    "pa-deal-compare",
    { "next-id": nextId },
    "Follow one example lead from intake to closing: without an operations team the deal falls through; with ProAgent VA it closes and the fee reaches your bank."
  );
}
