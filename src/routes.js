// Single list of site routes, shared by the browser app, the build-time
// prerender and the sitemap. Each page loads as its own chunk.
export const routes = [
  { path: "/", load: () => import("./pages/Home"), priority: "1.0" },
  { path: "/services", load: () => import("./pages/services/Services"), priority: "0.9" },
  { path: "/services/operations", load: () => import("./pages/services/Operations"), priority: "0.9", service: true },
  { path: "/services/growth", load: () => import("./pages/services/Growth"), priority: "0.9", service: true },
  { path: "/services/technology", load: () => import("./pages/services/Technology"), priority: "0.9", service: true },
  { path: "/results", load: () => import("./pages/results/Results"), priority: "0.8" },
  { path: "/results/executive-pro-home-buyers", load: () => import("./pages/results/cases").then((m) => ({ default: m.ExecutivePro })), priority: "0.7" },
  { path: "/results/wholesaling-ads", load: () => import("./pages/results/cases").then((m) => ({ default: m.WholesalingAds })), priority: "0.7" },
  { path: "/results/crm-cleanup", load: () => import("./pages/results/cases").then((m) => ({ default: m.CrmCleanup })), priority: "0.7" },
  { path: "/results/ppc-and-social", load: () => import("./pages/results/cases").then((m) => ({ default: m.PpcAndSocial })), priority: "0.7" },
  { path: "/about", load: () => import("./pages/About"), priority: "0.7" },
  { path: "/resources", load: () => import("./pages/resources/Resources"), priority: "0.7" },
  { path: "/resources/qualified-seller-lead", load: () => import("./pages/resources/guides").then((m) => ({ default: m.QualifiedLead })), priority: "0.6" },
  { path: "/resources/lead-follow-up-checklist", load: () => import("./pages/resources/guides").then((m) => ({ default: m.FollowUpChecklist })), priority: "0.6" },
  { path: "/resources/build-or-buy-software", load: () => import("./pages/resources/guides").then((m) => ({ default: m.BuildOrBuy })), priority: "0.6" },
  { path: "/tools", load: () => import("./pages/Tools"), priority: "0.6" },
  { path: "/free-audit", load: () => import("./pages/FreeAudit"), priority: "0.9" },
  { path: "/faq", load: () => import("./pages/Faq"), priority: "0.6" },
  { path: "/contact", load: () => import("./pages/Contact"), priority: "0.7" },
  { path: "/privacy-policy", load: () => import("./pages/legal/Privacy"), priority: "0.3" },
  { path: "/terms", load: () => import("./pages/legal/Terms"), priority: "0.3" },
];

export const notFoundRoute = { path: "*", load: () => import("./pages/NotFound") };

export function matchRoute(pathname) {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return routes.find((r) => r.path === clean) || notFoundRoute;
}
