import PageShell from "@/components/site/PageShell";
import AuditSection from "@/components/sections/AuditSection";
import FaqList from "@/components/sections/FaqList";
import usePageMeta from "@/hooks/usePageMeta";

export default function FreeAudit() {
  usePageMeta({ title: "Free Real Estate Operations Audit | Pro Agent VA Services", description: "A free 30-minute audit of your leads, follow-up and back office, with a written plan you keep.", path: "/free-audit" });
  return <PageShell><AuditSection page /><FaqList /></PageShell>;
}
