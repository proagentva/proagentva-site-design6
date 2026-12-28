import PageShell from "@/components/site/PageShell";
import AuditSection from "@/components/sections/AuditSection";
import FaqList from "@/components/sections/FaqList";
import { FAQ } from "@/content/faq";
import usePageMeta from "@/hooks/usePageMeta";

export default function FreeAudit() {
  usePageMeta({ title: "Free Operations Audit for Real Estate Businesses | Pro Agent VA Services", description: "A free 30-minute review of your leads, follow-up, marketing and systems. See where work gets stuck and what to fix first.", path: "/free-audit" });
  return <PageShell><AuditSection page /><FaqList items={FAQ.slice(0, 6)} more /></PageShell>;
}
