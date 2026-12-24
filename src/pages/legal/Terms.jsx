import LegalPage from "./LegalPage";

export default function Terms() {
  return <LegalPage title="Terms of Service" path="/terms" sections={["Services", "Payment", "Term and cancellation", "Confidentiality", "Ownership of work and tools", "Liability", "Governing law"]} />;
}
