// Tools the team works in. `confirmed: true` = named by Saif. The rest are
// common real estate tools listed for layout — Saif to keep only those the team
// has actually used for clients. Logos to be added as files later.
export const TOOLS = [
  { name: "REsimpli", cat: "CRM", confirmed: true },
  { name: "Podio", cat: "CRM", confirmed: true },
  { name: "smrtPhone", cat: "Dialers & phone", confirmed: true },
  { name: "Mojo Dialer", cat: "Dialers & phone", confirmed: true },
  { name: "BatchDialer", cat: "Dialers & phone" },
  { name: "CallTools", cat: "Dialers & phone" },
  { name: "PropStream", cat: "Data & skip tracing" },
  { name: "BatchLeads", cat: "Data & skip tracing" },
  { name: "DealMachine", cat: "Data & skip tracing" },
  { name: "GoHighLevel", cat: "CRM" },
  { name: "Follow Up Boss", cat: "CRM" },
  { name: "InvestorFuse", cat: "CRM" },
  { name: "Launch Control", cat: "Texting" },
  { name: "Google Ads", cat: "Marketing" },
  { name: "Meta Ads", cat: "Marketing" },
  { name: "Carrot", cat: "Marketing" },
  { name: "QuickBooks", cat: "Back office" },
  { name: "Google Workspace", cat: "Back office" },
  { name: "Slack", cat: "Back office" },
  { name: "Zapier", cat: "Automation" },
];

export const TOOL_CATS = [...new Set(TOOLS.map((t) => t.cat))];

// Simple colored monogram used until real logo files are added.
const HUES = ["#2563EB", "#FF6A00", "#0EA5E9", "#16A34A", "#7C3AED", "#DB2777", "#0891B2", "#CA8A04"];
export function toolColor(name) {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return HUES[h % HUES.length];
}
