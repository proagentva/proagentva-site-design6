import { Check } from "lucide-react";
import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import { Ph } from "@/components/site/Ph";
import usePageMeta from "@/hooks/usePageMeta";
import { GUARANTEE } from "@/content/proof";

const NUMBERS = [
  [GUARANTEE.prospects, "prospects called", "For each caller, every month."],
  [GUARANTEE.leads, "qualified leads", "For each caller, every month."],
  ["Or", "your money back", "If we don't reach the 40 leads."],
];
const QUALIFIED = ["The owner is open to selling", "Why they're selling", "How soon they want to sell", "The price they're asking", "The condition of the property"];
const TERMS = [
  ["When it starts", "When the first guaranteed month begins"],
  ["What you get back", "How much is refunded"],
  ["How to claim", "How to ask, and the deadline"],
  ["What we need from you", "For example: CRM access and an approved script"],
];

// Draft page. Final terms still to come from Saif.
export default function Guarantee() {
  usePageMeta({ title: "Money-Back Guarantee | Pro Agent VA Services", description: "40 qualified seller leads per cold caller every month, or your money back. How the Pro Agent VA Services guarantee works.", path: "/guarantee" });
  return (
    <PageShell>
      <PageHero title="40 qualified leads per caller. Or your money back." sub="A guarantee for our cold calling clients, with a number you can check." />
      <section className="bg-light py-20">
        <dl className="wrap grid gap-10 md:grid-cols-3">
          {NUMBERS.map(([n, t, d]) => (
            <div key={t} className="border-t-2 border-brand-orange pt-5">
              <dt className="text-[60px] font-extrabold leading-none tracking-[-0.05em] text-coal-900">{n}<span className="mt-2 block text-[24px] tracking-[-0.02em]">{t}</span></dt>
              <dd className="mt-2 text-body-muted">{d}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="bg-mist py-20">
        <div className="wrap grid gap-14 lg:grid-cols-2">
          <div>
            <h2 className="text-[34px] leading-tight text-coal-900">What counts as a qualified lead</h2>
            <p className="mt-3 text-body-muted">We've spoken to the owner and confirmed all five.</p>
            <ul className="mt-6 grid gap-3">{QUALIFIED.map((x) => <li key={x} className="flex gap-3 text-[19px] text-coal-900"><Check className="mt-1 h-6 w-6 shrink-0 text-brand-rust" aria-hidden />{x}</li>)}</ul>
          </div>
          <div id="terms" className="scroll-mt-28">
            <h2 className="text-[34px] leading-tight text-coal-900">Terms and conditions</h2>
            <p className="mt-3 text-body-muted">The full terms are written into your service agreement before we start.</p>
            <dl className="mt-6 grid gap-5">{TERMS.map(([t, ph]) => <div key={t} className="border-t border-mist-200 pt-4"><dt className="font-bold text-coal-900">{t}</dt><dd className="mt-1.5"><Ph>{ph}</Ph></dd></div>)}</dl>
          </div>
        </div>
      </section>
      <CtaBand />
    </PageShell>
  );
}
