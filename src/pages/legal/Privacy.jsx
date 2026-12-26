import PageShell from "@/components/site/PageShell";
import LegalLayout, { LegalSection, LegalList } from "./LegalLayout";
import usePageMeta from "@/hooks/usePageMeta";

export default function Privacy() {
  usePageMeta({
    title: "Privacy Policy | Pro Agent VA Services",
    description:
      "How ProAgent VA collects, uses, and protects information from our website visitors and clients, including how we handle Client CRM and lead data.",
    path: "/privacy-policy",
  });

  return (
    <PageShell>
      <LegalLayout title="Privacy Policy" updated="August 24, 2026">
        <p>
          ProAgent VA ("ProAgent VA," "we," "us," or "our") provides virtual assistant and back-office support
          services to real estate investors, real estate teams, and service-based businesses ("Clients," "you").
          This Privacy Policy explains how we collect, use, disclose, and safeguard information when you visit
          our website (the "Site") or engage our services.
        </p>
        <p>
          By using our Site or services, you agree to the terms of this Privacy Policy. If you do not agree,
          please do not use our Site or services.
        </p>

        <LegalSection heading="1. Information We Collect">
          <p className="font-semibold text-coal-900">1.1 Information You Provide Directly</p>
          <p>We may collect information you voluntarily provide when you:</p>
          <LegalList
            items={[
              "Fill out a contact or inquiry form on our Site",
              "Schedule a call or consultation",
              "Sign a service agreement with us",
              "Communicate with us via email, phone, or chat",
            ]}
          />
          <p>
            This may include: your name, business name, email address, phone number, and details about your
            business needs.
          </p>

          <p className="font-semibold text-coal-900">1.2 Client Data We Process on Your Behalf</p>
          <p>
            As part of delivering our services, we may access, handle, or process data within your business
            systems, including but not limited to:
          </p>
          <LegalList
            items={[
              "CRM platforms (e.g., lead records, contact information, deal/pipeline data)",
              "Lead generation and marketing tool data",
              "Call recordings and transcripts",
              "Email and calendar systems, where access is granted for service delivery",
            ]}
          />
          <p>
            This data belongs to you, our Client, and is processed strictly on your behalf and according to
            your instructions. See Section 4 ("How We Handle Client CRM &amp; Lead Data") for details.
          </p>

          <p className="font-semibold text-coal-900">1.3 Information Collected Automatically</p>
          <p>
            When you visit our Site, we may automatically collect certain technical information, including:
          </p>
          <LegalList
            items={[
              "IP address",
              "Browser type and device information",
              "Pages visited and time spent on the Site",
              "Referring website",
            ]}
          />
          <p>This information is typically collected via cookies and similar tracking technologies (see Section 6).</p>
        </LegalSection>

        <LegalSection heading="2. How We Use Information">
          <p>We use the information we collect to:</p>
          <LegalList
            items={[
              "Respond to inquiries and provide requested information",
              "Deliver, maintain, and improve our services",
              "Communicate with Clients about their account or services",
              "Process payments and manage billing",
              "Analyze Site usage to improve user experience",
              "Comply with legal obligations",
            ]}
          />
          <p>We do <span className="font-semibold text-coal-900">not</span> sell personal information to third parties.</p>
        </LegalSection>

        <LegalSection heading="3. How We Share Information">
          <p>We may share information with:</p>
          <LegalList
            items={[
              "Service providers who support our operations (e.g., payment processors, scheduling tools, hosting providers), under confidentiality obligations",
              "Team members directly involved in delivering services to you",
              "Legal authorities, if required by law, subpoena, or to protect our legal rights",
            ]}
          />
          <p>
            We do not share Client CRM or lead data with any third party outside of what is necessary to
            deliver the agreed-upon services, without your consent.
          </p>
        </LegalSection>

        <LegalSection heading="4. How We Handle Client CRM & Lead Data">
          <p>
            Because our services often involve direct access to Client CRM systems, lead databases, and related
            business tools, we take the handling of this data seriously:
          </p>
          <LegalList
            items={[
              "Ownership: All CRM, lead, and business data accessed during our engagement remains the sole property of the Client.",
              "Purpose limitation: Data is accessed and used solely to perform the services outlined in your service agreement — not for any unrelated purpose.",
              "Access control: Only team members assigned to your account are granted access to your systems, and access is revoked upon completion or termination of services.",
              "No unauthorized retention: We do not retain copies of Client CRM or lead data beyond what is necessary for active service delivery, unless otherwise agreed in writing.",
              "Confidentiality: All team members are bound by confidentiality agreements covering any Client data they access.",
              "Security practices: We use industry-standard security practices (secure logins, restricted access, confidentiality agreements) to protect Client data while it is within our care.",
            ]}
          />
          <p>
            If you have specific data handling requirements (e.g., a Data Processing Agreement, NDA, or
            specific security protocols), we are happy to accommodate these as part of your service agreement.
          </p>
        </LegalSection>

        <LegalSection heading="5. Data Retention">
          <p>We retain personal information and Client data only as long as necessary to:</p>
          <LegalList
            items={["Deliver active services", "Comply with legal, tax, or accounting obligations", "Resolve disputes and enforce agreements"]}
          />
          <p>Once no longer needed, data is securely deleted or anonymized.</p>
        </LegalSection>

        <LegalSection heading="6. Cookies & Tracking Technologies">
          <p>
            Our Site may use cookies and similar technologies to improve functionality and understand how
            visitors use the Site. You can control cookie preferences through your browser settings. Disabling
            cookies may affect certain Site features.
          </p>
        </LegalSection>

        <LegalSection heading="7. Data Security">
          <p>
            We implement reasonable administrative, technical, and physical safeguards designed to protect
            information from unauthorized access, disclosure, alteration, or destruction. However, no method
            of transmission or storage is 100% secure, and we cannot guarantee absolute security.
          </p>
        </LegalSection>

        <LegalSection heading="8. Your Rights">
          <p>Depending on your location, you may have rights regarding your personal information, including the right to:</p>
          <LegalList
            items={[
              "Request access to the personal information we hold about you",
              "Request correction of inaccurate information",
              "Request deletion of your information, subject to legal or contractual obligations",
              "Object to or restrict certain processing",
            ]}
          />
          <p>To exercise these rights, contact us using the information in Section 11.</p>
        </LegalSection>

        <LegalSection heading="9. International Data Transfers">
          <p>
            ProAgent VA operates internationally, with team members located outside the United States. By
            using our services, you acknowledge that your information may be accessed, processed, and stored
            in countries other than your own, including Pakistan, and that such countries may have data
            protection laws different from those in your jurisdiction. We take steps to ensure data is handled
            in accordance with this Privacy Policy regardless of where it is processed.
          </p>
        </LegalSection>

        <LegalSection heading="10. Children's Privacy">
          <p>
            Our Site and services are intended for businesses and are not directed at individuals under the
            age of 18. We do not knowingly collect personal information from children.
          </p>
        </LegalSection>

        <LegalSection heading="11. Contact Us">
          <p>If you have questions about this Privacy Policy or how we handle your information, contact us at:</p>
          <p>
            <span className="font-semibold text-coal-900">Email:</span>{" "}
            <a href="mailto:hello@proagentva.com" className="link">
              hello@proagentva.com
            </a>
            <br />
            <span className="font-semibold text-coal-900">Address:</span> 2nd Floor, Royal Business Tower, Lahore,
            Pakistan
          </p>
        </LegalSection>

        <LegalSection heading="12. Changes to This Policy">
          <p>
            We may update this Privacy Policy from time to time. The "Last Updated" date at the top of this
            page reflects the most recent revision. Continued use of our Site or services after changes are
            posted constitutes acceptance of the updated policy.
          </p>
        </LegalSection>
      </LegalLayout>
    </PageShell>
  );
}
