// Tools the team has worked in (from Saif's Upwork profile and this project).
// Logo files can replace the name badges later.
export const TOOLS = [
  { name: "REsimpli", cat: "CRM" },
  { name: "Mojo Dialer", cat: "Dialers and phone" },
  { name: "Podio", cat: "CRM" },
  { name: "PropStream", cat: "Data and skip tracing" },
  { name: "smrtPhone", cat: "Dialers and phone" },
  { name: "GoHighLevel", cat: "CRM" },
  { name: "Google Ads", cat: "Marketing" },
  { name: "CallTools", cat: "Dialers and phone" },
  { name: "HubSpot", cat: "CRM" },
  { name: "BatchLeads", cat: "Data and skip tracing" },
  { name: "Meta Ads", cat: "Marketing" },
  { name: "Launch Control", cat: "Texting and email" },
  { name: "Salesforce", cat: "CRM" },
  { name: "Zoho", cat: "CRM" },
  { name: "ReadyMode", cat: "Dialers and phone" },
  { name: "RingCentral", cat: "Dialers and phone" },
  { name: "OpenPhone", cat: "Dialers and phone" },
  { name: "REISift", cat: "Data and skip tracing" },
  { name: "SkipGenie", cat: "Data and skip tracing" },
  { name: "InvestorLift", cat: "Data and skip tracing" },
  { name: "REI Reply", cat: "Texting and email" },
  { name: "Twilio", cat: "Texting and email" },
  { name: "Klaviyo", cat: "Texting and email" },
  { name: "Constant Contact", cat: "Texting and email" },
  { name: "WordPress", cat: "Marketing" },
  { name: "Webflow", cat: "Marketing" },
  { name: "SEMrush", cat: "Marketing" },
  { name: "Google Analytics", cat: "Marketing" },
  { name: "Zapier", cat: "Automation" },
  { name: "n8n", cat: "Automation" },
  { name: "DocuSign", cat: "Contracts and back office" },
  { name: "dotloop", cat: "Contracts and back office" },
  { name: "Google Workspace", cat: "Contracts and back office" },
  { name: "Slack", cat: "Contracts and back office" },
  { name: "Trello", cat: "Contracts and back office" },
  { name: "ClickUp", cat: "Contracts and back office" },
];

export const TOOL_CATS = [...new Set(TOOLS.map((t) => t.cat))];

const HUES = ["#D9480F", "#2B2B2B", "#1D6FB8", "#2F7D32", "#8A3B12", "#5C5C5C"];
export function toolColor(name) {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return HUES[h % HUES.length];
}

// Our own products, separate from custom work for a client.
export const APPS = [
  { name: "Get ARV", text: "Estimates after-repair value and underwrites a property with AI." },
  { name: "CRM Pro", text: "One place for your leads, follow-ups and deals, built for real estate teams." },
];
