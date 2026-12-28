import { Code2, Megaphone, Workflow } from "lucide-react";

// The three service lines. Cards, menus, the footer and the service pages all
// read from here.
export const SERVICES = [
  {
    slug: "operations",
    name: "Operations",
    Icon: Workflow,
    sub: "Leads, follow-up and back office",
    outcome: "Every lead worked. Every deal tracked.",
    card: ["Lead response and qualification", "Cold calling and appointment setting", "Follow-up and CRM management", "Dispositions and underwriting support", "Transaction coordination and bookkeeping"],
    title: "Your operation, run by a team that owns it.",
    intro: "We run the work between a new lead and a closed deal: calling, follow-up, CRM, dispositions and the back office.",
    meta: { title: "Managed Real Estate Operations | Pro Agent VA Services", description: "Lead response, cold calling, seller follow-up, CRM management, dispositions, transaction coordination and back office, run as one managed service." },
    groups: [
      { title: "Acquisitions", text: "Sellers get a fast answer and steady follow-up, and your closer gets the full story.", items: ["Lead response and qualification", "Cold calling and appointment setting", "Seller follow-up by call, text and email", "Property underwriting support"] },
      { title: "Dispositions", text: "Your deals reach the right buyers, and every reply is tracked.", items: ["Cash buyer list building and cleanup", "Deal marketing by text and email", "Calls to active buyers", "Offer tracking"] },
      { title: "Pipeline and CRM", text: "One place that shows what's happening with every lead.", items: ["CRM setup, cleanup and upkeep", "Pipeline stages and next steps", "Seller and buyer communication", "Reports on calls, leads and appointments"] },
      { title: "Back office", text: "The paperwork moves without you chasing it.", items: ["Transaction coordination", "Administrative work", "Bookkeeping and invoicing", "Quality checks on the work"] },
    ],
    measures: ["Speed to first reply", "Follow-ups done on time", "Qualified leads and appointments", "Contracts and closings"],
    cases: ["executive-pro-home-buyers", "crm-cleanup"],
    faq: ["What do you actually take over?", "Do I have to change my tools?", "What hours does your team work?", "Is my data safe?"],
  },
  {
    slug: "growth",
    name: "Growth",
    Icon: Megaphone,
    sub: "Ads, SEO, websites and outreach",
    outcome: "More qualified leads from what you spend.",
    card: ["Google and Meta ads", "SEO and AI search", "Websites and landing pages", "Outbound calls, texts and email", "Social media and content"],
    title: "Marketing judged by deals, not clicks.",
    intro: "We run your ads, search, website and outreach together, and follow each lead through to what it became.",
    meta: { title: "Real Estate Marketing, SEO & Lead Generation | Pro Agent VA Services", description: "Managed Google and Meta ads, SEO, AI search, real estate websites, social media and outbound outreach, measured by qualified leads and cost per deal." },
    groups: [
      { title: "Paid ads", text: "Campaigns built around people who are ready to talk.", items: ["Google Ads", "Facebook and Instagram ads", "Landing pages and funnels", "Weekly budget and search-term checks"] },
      { title: "Search and website", text: "Get found when someone in your market starts looking.", items: ["SEO by market and service", "AI search optimization", "Websites and conversion fixes", "Content written for real questions"] },
      { title: "Outreach", text: "Reach owners and partners who aren't searching yet.", items: ["Outbound prospecting", "Email and text campaigns", "Multichannel follow-up", "Appointment generation"] },
      { title: "Brand and nurture", text: "Stay in front of the people who aren't ready today.", items: ["Social media management", "Content marketing", "Lead nurturing", "Marketing reports you can act on"] },
    ],
    measures: ["Cost per qualified lead", "Lead-to-appointment rate", "Cost per deal", "Return on ad spend"],
    cases: ["wholesaling-ads", "ppc-and-social"],
    faq: ["How will I know it's working?", "What does it cost?", "Do I have to change my tools?", "Do you work with businesses outside real estate?"],
  },
  {
    slug: "technology",
    name: "Technology",
    Icon: Code2,
    sub: "Custom apps, AI and automation",
    outcome: "Software that fits how you work.",
    card: ["Custom internal apps and portals", "CRM setup and optimization", "AI workflows and automation", "Integrations and dashboards", "Ongoing maintenance"],
    title: "Custom software for the way your business works.",
    intro: "We find the step that slows your team down, build the tool that fixes it and keep it running.",
    meta: { title: "Custom Business Apps, AI & Automation | Pro Agent VA Services", description: "Custom internal apps, CRM implementation, AI workflows, API integrations, dashboards and automation, designed, built, tested and maintained by one team." },
    groups: [
      { title: "Custom apps and portals", text: "For work that no off-the-shelf product handles well.", items: ["Internal business applications", "Client, buyer and team portals", "Calculators and operational tools", "Databases behind all of it"] },
      { title: "AI and automation", text: "For steps your team repeats all day.", items: ["AI-powered workflows", "Process automation", "Automatic lead routing and qualification", "Reminders, alerts and handoffs"] },
      { title: "CRM and integrations", text: "For tools that should share the same information.", items: ["CRM implementation and optimization", "API integrations", "Data migration and cleanup", "Dialer, forms, ads and accounting connections"] },
      { title: "Dashboards and care", text: "For seeing the business, and keeping the software healthy.", items: ["Custom dashboards and reports", "Fixes and updates", "New features as you grow", "Documentation and team training"] },
    ],
    measures: ["Hours of manual work removed", "Errors and duplicate records", "Time from lead to first reply", "How often the team uses it"],
    cases: [],
    faq: ["Can you build software for a process that's unique to us?", "Do I have to change my tools?", "Do you work with businesses outside real estate?", "Is my data safe?"],
  },
];

export const serviceBySlug = (slug) => SERVICES.find((s) => s.slug === slug);
