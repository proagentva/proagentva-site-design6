import { ChevronDown } from "lucide-react";
import SectionHead from "../site/SectionHead";
import { WithPh } from "../site/Ph";
import { FAQ } from "@/content/faq";

export default function FaqList({ items = FAQ, title = "Questions, answered.", head = true }) {
  return (
    <section className="bg-mist py-24">
      <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        {head && <SectionHead kicker="FAQ" title={title} sub="Can't find your answer? Call or email us — a real person replies." />}
        <div className={`grid gap-3 ${head ? "" : "lg:col-span-2"}`}>
          {items.map((f) => (
            <details key={f.q} className="card group p-0 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 text-[19px] font-bold text-navy-900">
                {f.q}
                <ChevronDown className="h-5 w-5 shrink-0 transition group-open:rotate-180" />
              </summary>
              <p className="px-6 pb-6 text-[17px] text-body-muted"><WithPh text={f.a} /></p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
