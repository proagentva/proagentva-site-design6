import LegalPage from "./LegalPage";

export default function Privacy() {
  return <LegalPage title="Privacy Policy" path="/privacy-policy" sections={["Information we collect", "How we use it", "Client data we handle", "Cookies and analytics", "Your rights", "Contact"]} />;
}
