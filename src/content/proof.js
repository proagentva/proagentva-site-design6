// Only figures Saif has confirmed go here. Anything unconfirmed stays off the
// site until he signs it off (see the launch list in README.md).
export const STATS = [
  { value: "7 years", label: "Founder Saif Shah's experience in U.S. real estate operations" },
  { value: "16+", label: "Real estate companies we've worked with" },
  { value: "10", label: "States where we've supported real estate teams" },
];

export const CLIENTS = ["Executive Pro Home Buyers", "Taylor Made Property Solutions", "Executive Home Group", "Vista Property Solutions"];

// Video quotes are taken from what each client says on camera.
export const VIDEO_REVIEWS = [
  { name: "Ryan Byrd", company: "Executive Pro Home Buyers", videoId: "RoUD_lPQTaY", quote: "Before Pro Agent VA, we were definitely in a bottleneck with our wholesaling company. Much easier now." },
  { name: "Norman Taylor", company: "Co-owner, sellmymdhousefast.com", videoId: "Tb2PbMV-I18", quote: "The best part of this was they were able to do that without me being there. Communication is top-notch." },
  { name: "Rebecca Garcia", company: "Coldwell Banker", videoId: "CwO6wLiohFU", quote: "We're getting a steady flow of leads directly into our CRM, and many of those leads have turned into real opportunities and deals." },
];

export const WRITTEN_REVIEWS = [
  { name: "Joseph Tipa", company: "U.S. real estate wholesaler", quote: "Saif and his team are rockstars. I started out as a total newbie in this industry — back then it was just me and Saif. Now we're a team of six, closing deals every month." },
  { name: "Simon Davey", company: "Vista Property Solutions", quote: "These guys are a blessing. They took over my systems and automated everything, which freed up my time to close more deals. More power to the ProAgent VA team." },
];

// Case study template. Leave a field out and the page skips it, so nothing is
// shown that we can't back up. `metric` cases get the large cards.
export const CASES = [
  {
    slug: "executive-pro-home-buyers",
    client: "Executive Pro Home Buyers",
    vertical: "Operations",
    type: "Cold calling and follow-up",
    lead: "3 cold callers brought in",
    metric: "160",
    metricLabel: "seller leads a month",
    line: "Outbound calling, seller qualification and follow-up run as one process.",
    chart: { kind: "callers", callers: 3, leads: 160 },
    title: "3 cold callers. 160 seller leads a month.",
    background: "A home-buying and wholesaling company led by Ryan Byrd.",
    challenge: "Ryan and his partner were handling follow-up themselves and checking in with buyers and sellers one by one. There was more work than two people could keep up with.",
    diagnosis: "The company had demand. What it lacked was the capacity to reach, qualify and follow up with enough sellers.",
    solution: "Three cold callers reached sellers and qualified them. Follow-up, junior dispositions, data entry and operations management were covered too, so leads kept moving after the first call.",
    rows: [["Cold callers", "3"], ["Seller leads", "160 a month"], ["Leads per caller", "About 53 a month"]],
    evidence: "Ryan describes the change in his own words in the video.",
    review: 0,
  },
  {
    slug: "wholesaling-ads",
    client: "U.S. wholesaling client",
    vertical: "Growth",
    type: "Paid ads",
    lead: "$20,000 in ad spend became",
    metric: "$150K+",
    metricLabel: "in commissions",
    line: "A 7.5x return on one quarter of paid ads, at $15–25 per qualified lead.",
    chart: { kind: "bars", bars: [["Ad spend", 20, "$20K"], ["Commissions", 150, "$150K+"]] },
    title: "$20,000 in ads turned into $150,000+ in commissions",
    background: "A real estate wholesaler. The name is kept confidential.",
    challenge: "The client was paying for marketing with no clear read on whether the cost per lead was competitive.",
    diagnosis: "Spend was being judged by lead count. The number that mattered was the cost of each qualified lead.",
    solution: "We built and managed the paid campaigns, combining channel strategy, targeting and lead qualification to bring that cost down.",
    period: "One quarter",
    rows: [["Ad spend", "$20,000"], ["Commissions generated", "$150,000+"], ["Cost per qualified lead", "$15–25"], ["Return", "7.5x"]],
  },
  {
    slug: "crm-cleanup",
    client: "Norman Taylor",
    vertical: "Operations",
    type: "CRM and lead management",
    title: "A cleaned-up CRM, with follow-up that runs without him",
    line: "We cleaned the CRM, then took over lead management and follow-up in the background.",
    background: "Norman runs home-buying companies in Maryland.",
    challenge: "His CRM needed a full cleanup, and managing leads and follow-up was taking time he needed for other work.",
    solution: "We cleaned the entire CRM, then managed the leads and follow-ups in it. When something changed, he heard about it in real time.",
    results: ["Leads and follow-ups handled without Norman having to be there", "Follow-up that turned into conversions", "Time freed up for contracts and conversions"],
    period: "A little over six months at the time of the video",
    evidence: "All of this comes from Norman's own video review.",
    review: 1,
  },
  {
    slug: "ppc-and-social",
    client: "Rebecca Garcia",
    vertical: "Growth",
    type: "PPC and social media",
    title: "A steady flow of leads, straight into the CRM",
    line: "Pay-per-click ads and consistent social media for a Maryland realtor.",
    background: "Rebecca is a Maryland realtor with Coldwell Banker.",
    challenge: "Her team was struggling to stay consistent on social media and to generate enough quality leads.",
    solution: "We took on pay-per-click advertising and social media marketing, with new leads going directly into the CRM.",
    results: ["A steady flow of leads into the CRM", "Many of those leads became real opportunities and deals", "A very low cost per lead, in Rebecca's words"],
    evidence: "All of this comes from Rebecca's own video review.",
    review: 2,
  },
];

export const TEAM = [
  { name: "Hassan Qureshi", role: "Director of Operations & QA", bio: "Makes sure every deliverable clears the bar before it reaches you." },
  { name: "Harris Ullah Khan", role: "Lead, Web & AI Search", bio: "Leads websites, SEO and showing up in AI answers." },
  { name: "Wajeeh Ul Hassan", role: "Performance Marketing Lead", bio: "Runs Google and Meta campaigns end to end." },
  { name: "Faryal Arif", role: "Operations & Accounts Manager", bio: "Keeps admin, invoicing and accounts accurate." },
];

// From the privacy policy.
export const SECURITY = [
  "Every team member signs a confidentiality agreement",
  "Only people assigned to your account get access",
  "Access is removed when the work ends",
  "Your CRM and lead data always belong to you",
];
