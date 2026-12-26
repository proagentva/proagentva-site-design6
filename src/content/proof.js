// Real figures and quotes, from Saif's brief and the live site.
export const STATS = [
  { value: "7 years", label: "in U.S. real estate" },
  { value: "13+", label: "companies served" },
  { value: "400K+", label: "calls made" },
  { value: "$1.2M+", label: "client revenue generated" },
  { value: "50+", label: "automation projects" },
];

export const CLIENTS = ["Executive Pro Home Buyers", "Taylor Made Property Solutions", "Executive Home Group", "Vista Property Solutions"];

export const VIDEO_REVIEWS = [
  { name: "Ryan Byrd", company: "Executive Pro Home Buyers", videoId: "RoUD_lPQTaY", quote: "Before ProAgent VA, me and my partner were in a constant bottleneck. It's much easier now. Shout out to Saif and ProAgent VA." },
  { name: "Norman Taylor", company: "Taylor Made Property Solutions", videoId: "Tb2PbMV-I18", quote: "The communication is top notch, and the best part — they handle everything without me being there." },
  { name: "Rebecca Garcia", company: "Executive Home Group, Coldwell Banker", videoId: "CwO6wLiohFU", quote: "Before working with Saif and ProAgent VA, we were struggling to stay consistent on social media and generate enough quality leads. Now we're getting a steady flow of leads directly into our CRM — many of those have turned into real opportunities and deals, all at a very low cost per lead." },
];

export const WRITTEN_REVIEWS = [
  { name: "Joseph Tipa", company: "U.S. real estate wholesaler", quote: "Saif and his team are rockstars. I started out as a total newbie in this industry — back then it was just me and Saif. Now we're a team of six, closing deals every month." },
  { name: "Simon Davey", company: "Vista Property Solutions", quote: "These guys are a blessing. They took over my systems and automated everything, which freed up my time to close more deals. More power to the ProAgent VA team." },
];

export const CASES = [
  {
    slug: "executive-pro-home-buyers",
    client: "Executive Pro Home Buyers",
    type: "Home buyer",
    from: "About 80 leads a month",
    metric: "300+",
    metricLabel: "leads a month",
    line: "Response time went from delayed to within seconds, and the team closed 13+ deals in one quarter.",
    title: "From about 80 leads a month to more than 300",
    challenge: "Ryan and his partner were stuck in a constant operational bottleneck. Leads were coming in, but the systems to capture, qualify and follow up on them fast enough weren't there. Growth was capped by capacity, not demand.",
    solution: "We ran lead generation, follow-up and response systems end to end, turning a manual, inconsistent process into a structured pipeline.",
    rows: [["Monthly leads", "About 80", "300+"], ["Response time", "Delayed, inconsistent", "Within seconds"], ["Deals closed", "—", "13+ in one quarter"]],
    review: 0,
  },
  {
    slug: "wholesaling-ads",
    client: "U.S. wholesaling client",
    type: "Name kept confidential",
    from: "$20,000 in ad spend",
    metric: "$150K+",
    metricLabel: "in commissions",
    line: "A 7.5x return on one quarter of paid ads, at $15–25 per qualified lead.",
    title: "$20,000 in ads turned into $150,000+ in commissions",
    challenge: "The client was spending on paid marketing but had no clear read on whether their cost per lead was competitive.",
    solution: "We built and managed a $20,000-a-quarter paid marketing engine, combining channel strategy, targeting and qualification to bring down the cost of each qualified lead.",
    rows: [["Ad spend", "", "$20,000"], ["Commissions generated", "", "$150,000+"], ["Cost per qualified lead", "", "$15–25"], ["Return", "", "7.5x"]],
    review: null,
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
