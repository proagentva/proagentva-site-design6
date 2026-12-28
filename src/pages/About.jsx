import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import SectionHead from "@/components/site/SectionHead";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/site/CtaBand";
import TeamTrust from "@/components/sections/TeamTrust";
import { crumbs } from "@/lib/schema";
import usePageMeta from "@/hooks/usePageMeta";

const BELIEFS = [
  ["You can't fix what you can't see", "Most operators are guessing where their time, leads and money go. We make it visible, process by process."],
  ["One owner for the whole process", "Work slips when five people each own a piece. We coordinate the team, and you have one point of contact."],
  ["AI should earn its place", "We don't bolt AI onto old processes. We rebuild the process around what AI can now do well."],
];

export default function About() {
  usePageMeta({ schema: crumbs(["About", "/about"]), title: "About Us | Pro Agent VA Services", description: "Pro Agent VA Services runs operations, growth and technology for U.S. real estate businesses. Meet founder Saif Shah and the team.", path: "/about" });
  return (
    <PageShell>
      <PageHero title="Built inside real estate operations." sub="Our founder ran the work before he built a company around it." />
      <section className="bg-light section">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHead title="Why Pro Agent VA exists." />
          <div className="lead grid gap-5 text-body-muted">
            <p>Saif Shah spent seven years running the full operations stack for U.S. real estate companies, from lead generation and acquisitions to transaction coordination.</p>
            <p>He kept seeing the same thing: businesses still working the old way, unaware of how much AI and good data could do for them. He built Pro Agent VA to close that gap: one team that takes over the process, brings the right technology and answers for the result.</p>
          </div>
        </div>
      </section>
      <TeamTrust title="The people behind it." />
      <section className="bg-light section"><div className="wrap grid gap-10 md:grid-cols-3">{BELIEFS.map(([t, d]) => <Reveal key={t} className="border-t-2 border-brand-orange pt-5"><h2 className="text-[26px] leading-tight text-coal-900">{t}</h2><p className="mt-2 text-body-muted">{d}</p></Reveal>)}</div></section>
      <CtaBand />
    </PageShell>
  );
}
