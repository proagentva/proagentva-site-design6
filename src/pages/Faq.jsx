import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import FaqList from "@/components/sections/FaqList";
import { FAQ } from "@/content/faq";
import usePageMeta from "@/hooks/usePageMeta";

export default function Faq() {
  usePageMeta({ title: "FAQ | Pro Agent VA Services", description: "Answers about what we take over, how pricing works, the tools we use, your data and ending an agreement.", path: "/faq", schema: { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) } });
  return (
    <PageShell>
      <PageHero title="Common questions." sub="How managed services, pricing, tools and data access work." />
      <FaqList head={false} />
      <CtaBand />
    </PageShell>
  );
}
