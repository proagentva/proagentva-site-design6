import PageShell from "@/components/site/PageShell";
import AuditSection from "@/components/sections/AuditSection";
import usePageMeta from "@/hooks/usePageMeta";

export default function Contact() {
  usePageMeta({ title: "Contact | Pro Agent VA Services", description: "Call, email or book a time with Pro Agent VA Services. U.S. phone (914) 540-6210. We reply within one business day.", path: "/contact" });
  return <PageShell><AuditSection page contact /></PageShell>;
}
