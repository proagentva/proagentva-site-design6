// Single list of site routes, shared by the browser app, the build-time
// prerender and the sitemap. Each page loads as its own chunk.
export const routes = [
  { path: "/", load: () => import("./pages/Home"), priority: "1.0" },
  { path: "/solutions", load: () => import("./pages/solutions/Solutions"), priority: "0.9" },
  { path: "/solutions/starter", load: () => import("./pages/solutions/Starter"), priority: "0.9", service: true },
  { path: "/solutions/growth", load: () => import("./pages/solutions/Growth"), priority: "0.9", service: true },
  { path: "/solutions/full-operations", load: () => import("./pages/solutions/FullOperations"), priority: "0.9", service: true },
  { path: "/solutions/enterprise", load: () => import("./pages/solutions/Enterprise"), priority: "0.9", service: true },
  { path: "/marketing", load: () => import("./pages/Marketing"), priority: "0.8", service: true },
  { path: "/tools", load: () => import("./pages/Tools"), priority: "0.7" },
  { path: "/results", load: () => import("./pages/results/Results"), priority: "0.8" },
  { path: "/results/executive-pro-home-buyers", load: () => import("./pages/results/ExecutivePro"), priority: "0.7" },
  { path: "/results/wholesaling-ads", load: () => import("./pages/results/WholesalingAds"), priority: "0.7" },
  { path: "/free-audit", load: () => import("./pages/FreeAudit"), priority: "0.9" },
  { path: "/pricing", load: () => import("./pages/Pricing"), priority: "0.8" },
  { path: "/about", load: () => import("./pages/About"), priority: "0.7" },
  { path: "/faq", load: () => import("./pages/Faq"), priority: "0.6" },
  { path: "/contact", load: () => import("./pages/Contact"), priority: "0.7" },
  { path: "/privacy-policy", load: () => import("./pages/legal/Privacy"), priority: "0.3" },
  { path: "/terms", load: () => import("./pages/legal/Terms"), priority: "0.3" },
  { path: "/guarantee", load: () => import("./pages/legal/Guarantee"), priority: "0.6" },
];

export const notFoundRoute = { path: "*", load: () => import("./pages/NotFound") };

export function matchRoute(pathname) {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return routes.find((r) => r.path === clean) || notFoundRoute;
}
