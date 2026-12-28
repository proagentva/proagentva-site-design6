import { Link } from "react-router-dom";
import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import SectionHead from "@/components/site/SectionHead";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/site/CtaBand";
import ToolBadge from "@/components/site/ToolBadge";
import { PhBlock } from "@/components/site/Ph";
import usePageMeta from "@/hooks/usePageMeta";
import { APPS, TOOLS, TOOL_CATS } from "@/content/tools";

const BUILDS = [
  ["Internal apps", "Deal trackers, portals and dashboards your team uses every day."],
  ["Integrations", "Your CRM, dialer, data and accounting sharing the same records."],
  ["Automations", "The repetitive steps between your tools, done for you."],
];

export default function Tools() {
  usePageMeta({ title: "Real Estate Tools & Custom Apps | Pro Agent VA Services", description: "We work inside the CRM, dialer and data tools you already use, and build our own real estate apps including CRM Pro and Get ARV.", path: "/tools" });
  return (
    <PageShell>
      <PageHero title="Every tool you use, we already know it." sub="Keep your setup. We work inside it.">
        <Link to="/tools#our-apps" className="btn btn-glow mt-9"><span className="fill" aria-hidden />And we offer our own apps too</Link>
      </PageHero>
      <section className="bg-light py-20">
        <div className="wrap grid gap-x-12 gap-y-10 md:grid-cols-2">
          {TOOL_CATS.map((c) => (
            <Reveal key={c}>
              <h2 className="text-[24px] text-coal-900">{c}</h2>
              <div className="mt-4 flex flex-wrap gap-2.5">{TOOLS.filter((t) => t.cat === c).map((t) => <ToolBadge key={t.name} name={t.name} className="!shadow-none ring-1 ring-mist-200" />)}</div>
            </Reveal>
          ))}
          <p className="text-body-muted md:col-span-2">Using something else? We'll learn it at our cost. Tool names belong to their owners.</p>
        </div>
      </section>
      <section id="our-apps" className="bg-deep-alt py-20 sm:py-24">
        <div className="wrap">
          <SectionHead dark title="We build the tools your operation runs on." sub="Made by Pro Agent VA for our clients, and free to use while you work with us." />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {APPS.map(([n, d]) => <Reveal key={n} className="glass p-4"><PhBlock label={`${n} screenshot`} className="aspect-[16/9]" /><div className="flex items-center gap-5 p-4"><PhBlock label="Logo" className="h-[112px] w-[112px] shrink-0 !p-2" /><div><h3 className="text-[28px]">{n}</h3><p className="mt-1 text-soft">{d}</p></div></div></Reveal>)}
          </div>
          <h3 className="mt-14 text-[30px]">Need something else? We build custom apps too.</h3>
          <div className="mt-6 grid gap-8 md:grid-cols-3">{BUILDS.map(([t, d]) => <div key={t} className="border-t-2 border-brand-orange pt-4"><h4 className="text-[22px]">{t}</h4><p className="mt-1.5 text-soft">{d}</p></div>)}</div>
        </div>
      </section>
      <CtaBand title="Doing something by hand that software should do?" sub="Show us in a free audit. We'll tell you if it's worth building." />
    </PageShell>
  );
}
