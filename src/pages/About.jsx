import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import SectionHead from "@/components/site/SectionHead";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/site/CtaBand";
import { Ph } from "@/components/site/Ph";
import TeamTrust from "@/components/sections/TeamTrust";
import usePageMeta from "@/hooks/usePageMeta";

const VALUES = [
  ["Own the outcome", "We measure ourselves on your numbers, not on hours logged."],
  ["Write it down", "Every process documented, so quality doesn't depend on one person."],
  ["Tell the truth", "Weekly reports with the real numbers — good weeks and bad ones."],
];

export default function About() {
  usePageMeta({ title: "About — The Team Behind Your Operations | Pro Agent VA Services", description: "Meet the team that runs operations for U.S. real estate businesses.", path: "/about" });
  return (
    <PageShell>
      <PageHero kicker="About us" title="The operations team behind your deals." sub={<>Founded in <Ph>year</Ph> to give U.S. real estate businesses the back end that big firms have — without the big-firm payroll.</>} />
      <section className="bg-light py-24">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <SectionHead kicker="Our story" title="Why we started ProAgent VA." />
          <Reveal className="grid gap-4 text-[18px]">
            <p><Ph>Paragraph 1 — how it started.</Ph></p>
            <p><Ph>Paragraph 2 — what you saw going wrong for real estate businesses.</Ph></p>
            <p><Ph>Paragraph 3 — what ProAgent VA does differently today.</Ph></p>
          </Reveal>
        </div>
      </section>
      <TeamTrust />
      <section className="bg-deep-alt py-24">
        <div className="wrap">
          <SectionHead dark kicker="How we work" title="Three rules we don't break." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {VALUES.map(([t, d], i) => (
              <Reveal key={t} delay={i * 80} className="glass p-7">
                <h3 className="text-[22px]">{t}</h3>
                <p className="mt-2 text-[17px] text-soft">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </PageShell>
  );
}
