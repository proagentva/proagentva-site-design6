import { trackConversion } from "./analytics";

// Sends a form to hello@proagentva.com through Web3Forms.
// Needs VITE_WEB3FORMS_KEY set on the Vercel project.
export async function submitForm(subject, fields, conversion = "contact_form_submitted") {
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: import.meta.env.VITE_WEB3FORMS_KEY,
      subject,
      from_name: "Pro Agent VA Services — Website",
      ...fields,
    }),
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || "Submission failed");
  trackConversion(conversion);
}
