import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import ContactBlock from "@/components/site/ContactBlock";
import usePageMeta from "@/hooks/usePageMeta";

export default function Contact() {
  usePageMeta({ title: "Contact | Pro Agent VA Services", description: "Call, email or book a call with Pro Agent VA Services.", path: "/contact" });
  return (
    <PageShell>
      <PageHero kicker="Contact" title="Let's talk about your operation." />
      <ContactBlock />
    </PageShell>
  );
}
