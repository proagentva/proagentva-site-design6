import { trackConversion } from "./analytics";

// Sends a form to hello@proagentva.com through Web3Forms.
// This is a public form key (made to be used in the browser), not a secret.
const KEY = import.meta.env.VITE_WEB3FORMS_KEY || "71d3c35f-3c08-422e-a687-0180be0eec3c";

export async function submitForm(subject, fields, conversion = "contact_form_submitted") {
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: KEY,
      subject,
      from_name: "Pro Agent VA Services — Website",
      ...fields,
    }),
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || "Submission failed");
  trackConversion(conversion);
}
