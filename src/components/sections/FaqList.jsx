import { ChevronDown } from "lucide-react";
import SectionHead from "../site/SectionHead";
import { WithPh } from "../site/Ph";
import { FAQ } from "@/content/faq";

export default function FaqList({ items = FAQ, title = "Before you ask.", head = true }) {
  return (
    <section className="bg-light py-20 sm:py-24">
      <div className={`wrap grid gap-10 ${head ? "lg:grid-cols-[0.7fr_1.3fr]" : ""}`}>
        {head && <SectionHead title={title} />}
        <div className="border-t border-mist-200">
          {items.map((f) => (
            <details key={f.q} className="group border-b border-mist-200 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex min-h-[72px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-[20px] font-bold leading-snug text-coal-900">{f.q}<ChevronDown className="h-6 w-6 shrink-0 text-brand-rust transition group-open:rotate-180" aria-hidden /></summary>
              <p className="max-w-3xl pb-6 text-body-muted"><WithPh text={f.a} /></p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
