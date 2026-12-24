import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import FaqList from "@/components/sections/FaqList";
import usePageMeta from "@/hooks/usePageMeta";

export default function Faq() {
  usePageMeta({ title: "FAQ | Pro Agent VA Services", description: "Answers on contracts, hours, quality, data security, tools and pricing.", path: "/faq" });
  return (
    <PageShell>
      <PageHero kicker="FAQ" title="Questions, answered." sub="Straight answers on contracts, hours, quality, security and price." />
      <FaqList head={false} />
      <CtaBand />
    </PageShell>
  );
}
