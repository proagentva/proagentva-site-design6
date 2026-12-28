import { createElement, useEffect } from "react";

// Loads the side-by-side deal comparison (public/deal-compare.js): one example
// lead followed from first reply to buyer, without and with ProAgent VA.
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
    "Follow one example lead from the first reply to a buyer: without an operations team the deal stalls; with ProAgent VA a buyer accepts."
  );
}
