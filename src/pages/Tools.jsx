import { Link } from "react-router-dom";
import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/site/CtaBand";
import ToolBadge from "@/components/site/ToolBadge";
import { crumbs } from "@/lib/schema";
import usePageMeta from "@/hooks/usePageMeta";
import { TOOLS, TOOL_CATS } from "@/content/tools";

export default function Tools() {
  usePageMeta({ title: "Real Estate Tools We Work In | Pro Agent VA Services", description: "The CRMs, dialers, data, marketing and automation tools our team works in, from REsimpli and GoHighLevel to Google Ads and Zapier.", path: "/tools", schema: crumbs(["Resources", "/resources"], ["Tools", "/tools"]) });
  return (
    <PageShell>
      <PageHero title="Keep your tools. We'll work inside them." sub="You shouldn't have to rebuild your setup to work with us." crumb={["All resources", "/resources"]} />
      <section className="bg-light section">
        <div className="wrap grid gap-x-12 gap-y-10 md:grid-cols-2">
          {TOOL_CATS.map((c) => (
            <Reveal key={c}>
              <h2 className="text-[24px] text-coal-900">{c}</h2>
              <div className="mt-4 flex flex-wrap gap-2.5">{TOOLS.filter((t) => t.cat === c).map((t) => <ToolBadge key={t.name} name={t.name} className="!shadow-none ring-1 ring-mist-200" />)}</div>
            </Reveal>
          ))}
          <p className="text-body-muted md:col-span-2">Using something else? We'll learn it at our cost. Need something that doesn't exist yet? <Link to="/services/technology" className="link text-coal-900">We build custom software too.</Link> Tool names belong to their owners.</p>
        </div>
      </section>
      <CtaBand title="Tools that don't talk to each other?" sub="Show us your setup in a free audit, and we'll map out what to connect first." />
    </PageShell>
  );
}
