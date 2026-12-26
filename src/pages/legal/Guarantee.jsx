import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import { Ph } from "@/components/site/Ph";
import usePageMeta from "@/hooks/usePageMeta";

const STEPS = [
  ["We agree on the targets", "Before we start, we put the numbers we're aiming for in writing.", "Which targets count"],
  ["We do the work and report on it", "You see the same numbers we do, so there are no surprises.", "How long the guarantee period is"],
  ["You get results, or your money back", "If we miss what we agreed on, you can ask for your money back.", "How much is refunded, and how to ask for it"],
];

export default function Guarantee() {
  usePageMeta({ title: "Money-Back Guarantee | Pro Agent VA Services", description: "Get results, or get your money back. How the Pro Agent VA Services guarantee works.", path: "/guarantee" });
  return (
    <PageShell>
      <PageHero title="Get results, or get your money back." sub="We'd rather give your money back than keep a client who isn't better off." />
      <section className="bg-light py-20">
        <ol className="wrap grid gap-10 md:grid-cols-3">
          {STEPS.map(([t, d, ph], i) => (
            <li key={t}>
              <span className="icon-tile text-[20px] font-extrabold" aria-hidden>{i + 1}</span>
              <h2 className="mt-5 text-[26px] leading-tight text-coal-900">{t}</h2>
              <p className="mt-2 text-body-muted">{d}</p>
              <p className="mt-4"><Ph>{ph}</Ph></p>
            </li>
          ))}
        </ol>
      </section>
      <CtaBand />
    </PageShell>
  );
}
