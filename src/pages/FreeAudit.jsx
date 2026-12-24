import { CheckCircle2 } from "lucide-react";
import PageShell from "@/components/site/PageShell";
import AuditForm from "@/components/site/AuditForm";
import Reveal from "@/components/site/Reveal";
import AuditSteps from "@/components/sections/AuditSteps";
import FaqList from "@/components/sections/FaqList";
import usePageMeta from "@/hooks/usePageMeta";
import { FAQ } from "@/content/faq";

const YOU_GET = ["Where leads are slipping through", "How fast you really respond", "What your follow-up is costing you", "What to fix first — and what it's worth"];

export default function FreeAudit() {
  usePageMeta({ title: "Free Real Estate Operations Audit | Pro Agent VA Services", description: "A free 30-minute audit of your lead flow, follow-up and back office, with a written plan you keep.", path: "/free-audit" });
  return (
    <PageShell>
      <section className="bg-deep pb-20 pt-36 sm:pt-40">
        <div className="wrap grid items-start gap-12 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <p className="mb-4 text-[16px] font-semibold text-brand-amber">Free operations audit</p>
            <h1 className="h-display">Find out where your deals are leaking.</h1>
            <p className="lead mt-6 text-soft">30 minutes, your numbers, a written plan. No pitch — keep the plan whether you work with us or not.</p>
            <ul className="mt-8 grid gap-4">
              {YOU_GET.map((x) => <li key={x} className="flex gap-3 text-[18px]"><CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-brand-green" />{x}</li>)}
            </ul>
          </Reveal>
          <Reveal delay={120}><AuditForm id="page-audit" /></Reveal>
        </div>
      </section>
      <AuditSteps />
      <FaqList items={FAQ.slice(0, 5)} />
    </PageShell>
  );
}
