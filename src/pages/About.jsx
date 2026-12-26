import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import SectionHead from "@/components/site/SectionHead";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/site/CtaBand";
import TeamTrust from "@/components/sections/TeamTrust";
import usePageMeta from "@/hooks/usePageMeta";

const BELIEFS = [
  ["You can't fix what you can't see", "Most operators are guessing where their time, leads and money go. We make it visible, process by process."],
  ["You need a team, not a freelancer", "One generalist can't do five jobs well. You get a coordinated team with one point of contact."],
  ["AI should earn its place", "We don't bolt AI onto old processes. We rebuild the process around what AI can now do well."],
];

export default function About() {
  usePageMeta({ title: "About Us | Pro Agent VA Services", description: "Seven years, 400,000+ calls and 13+ U.S. real estate companies. Meet the team behind Pro Agent VA Services.", path: "/about" });
  return (
    <PageShell>
      <PageHero title="Built inside real estate operations." sub="Seven years, 400,000+ calls and 13+ U.S. real estate companies before we asked anyone to trust us with theirs." />
      <section className="bg-light py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHead title="Why ProAgent VA exists." />
          <div className="lead grid gap-5 text-body-muted">
            <p>Saif Shah spent seven years running the full operations stack for U.S. real estate companies, from lead generation and acquisitions to transaction coordination.</p>
            <p>He kept seeing the same thing: businesses still working the old way, unaware of how much AI and good data could do for them. He built ProAgent VA to close that gap for teams that don't have the time, people or tools to do it themselves.</p>
          </div>
        </div>
      </section>
      <TeamTrust title="The people behind it." />
      <section className="bg-light py-20"><div className="wrap grid gap-10 md:grid-cols-3">{BELIEFS.map(([t, d]) => <Reveal key={t} className="border-t-2 border-brand-orange pt-5"><h2 className="text-[26px] leading-tight text-coal-900">{t}</h2><p className="mt-2 text-body-muted">{d}</p></Reveal>)}</div></section>
      <CtaBand />
    </PageShell>
  );
}
