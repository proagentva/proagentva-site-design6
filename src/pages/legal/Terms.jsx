import PageShell from "@/components/site/PageShell";
import LegalLayout, { LegalSection, LegalList } from "./LegalLayout";
import usePageMeta from "@/hooks/usePageMeta";

export default function Terms() {
  usePageMeta({
    title: "Terms of Service | Pro Agent VA Services",
    description:
      "The terms governing use of the ProAgent VA website and virtual assistant / back-office support services.",
    path: "/terms",
  });

  return (
    <PageShell>
      <LegalLayout title="Terms of Service" updated="August 24, 2026">
        <p>
          These Terms of Service ("Terms") govern your access to and use of the ProAgent VA website (the
          "Site") and the virtual assistant and back-office support services provided by ProAgent VA
          ("ProAgent VA," "we," "us," or "our"). By accessing the Site or engaging our services, you ("Client,"
          "you") agree to be bound by these Terms.
        </p>
        <p>
          If you do not agree to these Terms, please do not use the Site or our services.
        </p>

        <LegalSection heading="1. Services">
          <p>
            ProAgent VA provides virtual support services to real estate investors, real estate teams, and
            service-based businesses, which may include but are not limited to: cold calling, lead generation,
            acquisitions support, CRM management, marketing support, administrative and back-office support,
            and related operational services ("Services").
          </p>
          <p>
            The specific scope, deliverables, pricing, and duration of Services provided to a Client will be
            defined in a separate service agreement, proposal, or statement of work ("Service Agreement")
            between ProAgent VA and the Client. In the event of a conflict between these Terms and a Service
            Agreement, the Service Agreement will govern for that engagement.
          </p>
        </LegalSection>

        <LegalSection heading="2. Client Responsibilities">
          <p>To enable us to deliver Services effectively, Clients agree to:</p>
          <LegalList
            items={[
              "Provide timely access to necessary systems, tools, and information (e.g., CRM logins, lead lists, marketing materials)",
              "Provide accurate and complete information relevant to the Services",
              "Respond to requests for feedback, approvals, or clarifications in a reasonably timely manner",
              "Ensure that any third-party tools or accounts provided to ProAgent VA are properly licensed and authorized for our use in delivering Services",
            ]}
          />
          <p>Delays in providing access or information may impact our ability to meet agreed timelines.</p>
        </LegalSection>

        <LegalSection heading="3. Fees & Payment">
          <LegalList
            items={[
              "Fees for Services will be outlined in the applicable Service Agreement.",
              "Payments are due according to the schedule specified in the Service Agreement.",
              "Late payments may result in suspension of Services until outstanding balances are resolved.",
              "All fees are non-refundable unless otherwise stated in the Service Agreement.",
            ]}
          />
        </LegalSection>

        <LegalSection heading="4. Confidentiality">
          <p>
            Both parties agree to keep confidential any non-public business, financial, technical, or client
            information disclosed during the course of the engagement, and to use such information solely for
            the purpose of delivering or receiving the Services. This obligation survives termination of the
            engagement.
          </p>
          <p>
            Client CRM, lead, and business data accessed by ProAgent VA remains the property of the Client at
            all times. See our{" "}
            <a href="/privacy-policy" className="link">
              Privacy Policy
            </a>{" "}
            for details on how we handle this data.
          </p>
        </LegalSection>

        <LegalSection heading="5. Intellectual Property">
          <LegalList
            items={[
              "Any pre-existing materials, tools, processes, or intellectual property owned by ProAgent VA prior to the engagement remain our property.",
              "Work product created specifically for the Client as part of a paid engagement (e.g., custom scripts, campaign assets) will be owned by the Client upon full payment, unless otherwise specified in the Service Agreement.",
              "ProAgent VA retains the right to use general knowledge, skills, and non-confidential learnings gained during an engagement in future work with other clients.",
            ]}
          />
        </LegalSection>

        <LegalSection heading="6. Term & Termination">
          <LegalList
            items={[
              "Engagements continue for the term specified in the applicable Service Agreement, or on an ongoing basis if no fixed term is specified.",
              "Either party may terminate the engagement with written notice as specified in the Service Agreement (or, if unspecified, with 14 days' written notice).",
              "Upon termination, ProAgent VA will cease work, return or delete Client data as applicable (see our Privacy Policy), and invoice for any Services rendered up to the termination date.",
            ]}
          />
        </LegalSection>

        <LegalSection heading="7. Disclaimers">
          <LegalList
            items={[
              'Services are provided on an "as is" and "as available" basis.',
              "While we bring significant real estate industry and operational experience to every engagement, ProAgent VA does not guarantee specific business outcomes (e.g., number of deals closed, leads converted, or revenue generated), as these depend on factors outside our control.",
              "We are not a licensed real estate brokerage, legal service, or financial advisory firm, and nothing in our Services should be construed as legal, financial, or real estate licensing advice.",
            ]}
          />
        </LegalSection>

        <LegalSection heading="8. Limitation of Liability">
          <p>
            To the fullest extent permitted by law, ProAgent VA's total liability arising out of or related to
            the Services shall not exceed the total fees paid by the Client to ProAgent VA in the three (3)
            months preceding the claim. ProAgent VA shall not be liable for indirect, incidental, special, or
            consequential damages, including lost profits or lost business opportunities.
          </p>
        </LegalSection>

        <LegalSection heading="9. Independent Contractor Relationship">
          <p>
            ProAgent VA and its team members act as independent contractors in the delivery of Services.
            Nothing in these Terms creates an employment, partnership, joint venture, or agency relationship
            between ProAgent VA and the Client.
          </p>
        </LegalSection>

        <LegalSection heading="10. Governing Law">
          <p>
            These Terms shall be governed by the laws of the Islamic Republic of Pakistan, without regard to
            conflict of law principles. Any disputes arising from these Terms or the Services shall be
            resolved through good-faith negotiation prior to formal litigation or arbitration, where possible.
          </p>
        </LegalSection>

        <LegalSection heading="11. Changes to These Terms">
          <p>
            We may update these Terms from time to time. The "Last Updated" date at the top of this page
            reflects the most recent revision. Continued use of our Site or Services after changes are posted
            constitutes acceptance of the updated Terms.
          </p>
        </LegalSection>

        <LegalSection heading="12. Contact Us">
          <p>Questions about these Terms can be directed to:</p>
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
      </LegalLayout>
    </PageShell>
  );
}
