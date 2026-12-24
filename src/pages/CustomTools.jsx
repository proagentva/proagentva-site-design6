import { Link } from "react-router-dom";
import { ArrowRight, Boxes, Gauge, Plug, Workflow } from "lucide-react";
import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import SectionHead from "@/components/site/SectionHead";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/site/CtaBand";
import { Ph, PhBlock } from "@/components/site/Ph";
import usePageMeta from "@/hooks/usePageMeta";

const KINDS = [
  { Icon: Boxes, t: "Internal apps", d: "Dashboards, deal trackers and portals your team uses every day." },
  { Icon: Workflow, t: "Workflow automation", d: "The repetitive steps between your tools, done automatically." },
  { Icon: Plug, t: "Integrations", d: "Your CRM, dialer, data and accounting talking to each other." },
  { Icon: Gauge, t: "Underwriting and analysis", d: "Tools like Get ARV that turn hours of research into minutes." },
];
const APPS = [
  { name: "CRM Pro", d: "Our CRM built for real estate operations teams." },
  { name: "Get ARV", d: "AI-powered property underwriting and ARV estimates." },
];

export default function CustomTools() {
  usePageMeta({ title: "Custom Tools — Software Built for Your Real Estate Operation | Pro Agent VA Services", description: "We build internal apps, automations and integrations around how your real estate business actually works.", path: "/custom-tools" });
  return (
    <PageShell>
      <PageHero kicker="Custom tools" title="We build the tools your operation runs on." sub="Not just automations — proper, robust internal apps, designed around your process and supported by the team that uses them every day.">
        <Link to="/free-audit" className="btn btn-primary mt-8">Talk about your tool <ArrowRight className="h-5 w-5" /></Link>
      </PageHero>
      <section className="bg-light py-24">
        <div className="wrap">
          <SectionHead kicker="What we build" title="If your team does it by hand, we can build it." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {KINDS.map(({ Icon, t, d }, i) => (
              <Reveal key={t} delay={i * 80} className="card p-7">
                <span className="grid h-12 w-12 place-items-center rounded-2xl text-white" style={{ background: "linear-gradient(135deg,#FF6A00,#FFA048)" }}><Icon className="h-6 w-6" /></span>
                <h3 className="mt-5 text-[21px] text-navy-900">{t}</h3>
                <p className="mt-2 text-[16px] text-body-muted">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-deep-alt py-24">
        <div className="wrap">
          <SectionHead dark kicker="Built in-house" title="Proof we use ourselves." />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {APPS.map((a, i) => (
              <Reveal key={a.name} delay={i * 100} className="glass overflow-hidden p-3">
                <PhBlock label={`${a.name} screenshot`} className="aspect-[16/10]" />
                <div className="p-5">
                  <h3 className="text-[26px]">{a.name}</h3>
                  <p className="mt-1.5 text-[17px] text-soft">{a.d}</p>
                  <p className="mt-3 text-[16px]"><Ph>One line: the problem it solved and the result</Ph></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-light py-24">
        <div className="wrap grid gap-10 lg:grid-cols-2">
          <SectionHead kicker="How it works" title="Scoped, built and supported." sub="We map the process, build a first version fast, then improve it with the people using it." />
          <ol className="grid gap-4">
            {["We map your process", "We build a first version", "Your team tries it", "We support and improve it"].map((s, i) => (
              <Reveal as="li" key={s} delay={i * 60} className="card flex items-center gap-4 p-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full font-bold text-white" style={{ background: "linear-gradient(135deg,#2563EB,#5BB8F5)" }}>{i + 1}</span>
                <span className="text-[18px] font-semibold text-navy-900">{s}</span>
              </Reveal>
            ))}
            <p className="text-[16px] text-body-muted">Included with: <Ph>which tiers include custom tools</Ph>. Ownership if you leave: <Ph>terms</Ph>.</p>
          </ol>
        </div>
      </section>
      <CtaBand title="Have a process that should be software?" />
    </PageShell>
  );
}
