const SITE = "https://www.proagentva.com";

// Breadcrumb structured data: crumbs(["Services", "/services"], ["Growth", "/services/growth"])
export function crumbs(...items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"], ...items].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE}${path}` })),
  };
}
