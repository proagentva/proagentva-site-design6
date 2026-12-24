// Build-time prerender: writes a real HTML file per route (content + title, meta,
// canonical and structured data), a branded 404.html, and sitemap.xml.
// Runs after `vite build` (browser bundle -> dist/) and the SSR build (-> dist-ssr/).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const SITE = "https://www.proagentva.com";
const OG_IMAGE = `${SITE}/og-image.png`;

const { render, routes } = await import(pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href);
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const organization = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE}/#organization`,
  name: "Pro Agent VA Services",
  alternateName: "ProAgent VA",
  url: `${SITE}/`,
  logo: `${SITE}/logo.png`,
  image: OG_IMAGE,
  description:
    "Operations partner for U.S. real estate businesses: lead follow-up, acquisitions, marketing, back office and custom tools.",
  telephone: "+1-405-871-7705",
  email: "hello@proagentva.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "2nd Floor, Royal Business Tower",
    addressLocality: "Lahore",
    addressCountry: "PK",
  },
  areaServed: { "@type": "Country", name: "United States" },
  founder: {
    "@type": "Person",
    name: "Saif Shah",
    jobTitle: "Founder & CEO",
    sameAs: "https://www.linkedin.com/in/saifshah24/",
  },
  contactPoint: [
    { "@type": "ContactPoint", telephone: "+1-405-871-7705", contactType: "sales", areaServed: "US", availableLanguage: "English" },
    { "@type": "ContactPoint", telephone: "+92-304-5991593", contactType: "customer support", availableLanguage: "English" },
  ],
  sameAs: [
    "https://www.linkedin.com/company/proagentva/",
    "https://www.instagram.com/proagentva",
    "https://www.facebook.com/profile.php?id=61572432755587",
    "https://www.youtube.com/channel/UCLtMaDt2ZKnwnO-tdz6ogbw",
  ],
};

function jsonLd(route, meta) {
  const blocks = [organization];
  if (route?.service) {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "Service",
      name: meta.title.split(" | ")[0],
      description: meta.description,
      url: `${SITE}${route.path}`,
      serviceType: meta.title.split(" | ")[0].replace(/ Services?$/, ""),
      provider: { "@id": `${SITE}/#organization` },
      areaServed: { "@type": "Country", name: "United States" },
    });
  }
  if (meta.schema) blocks.push(meta.schema);
  return blocks.map((b) => `<script type="application/ld+json">${JSON.stringify(b)}</script>`).join("\n    ");
}

function page(html, meta, route, { noindex = false } = {}) {
  const url = route && route.path !== "/" ? `${SITE}${route.path}` : `${SITE}/`;
  const image = meta.image || OG_IMAGE;
  let out = template;
  const set = (re, value) => {
    if (!re.test(out)) throw new Error(`prerender: tag not found for ${re}`);
    out = out.replace(re, value);
  };
  set(/<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`);
  set(/<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${esc(meta.description)}" />`);
  set(/<link rel="canonical"[^>]*\/>/, `<link rel="canonical" href="${url}" />`);
  set(/<meta property="og:url"[^>]*\/>/, `<meta property="og:url" content="${url}" />`);
  set(/<meta property="og:title"[^>]*\/>/, `<meta property="og:title" content="${esc(meta.title)}" />`);
  set(/<meta\s+property="og:description"[\s\S]*?\/>/, `<meta property="og:description" content="${esc(meta.description)}" />`);
  set(/<meta property="og:image" [^>]*\/>/, `<meta property="og:image" content="${image}" />`);
  set(/<meta name="twitter:title"[^>]*\/>/, `<meta name="twitter:title" content="${esc(meta.title)}" />`);
  set(/<meta\s+name="twitter:description"[\s\S]*?\/>/, `<meta name="twitter:description" content="${esc(meta.description)}" />`);
  set(/<meta name="twitter:image"[^>]*\/>/, `<meta name="twitter:image" content="${image}" />`);
  const headExtra = [noindex ? '<meta name="robots" content="noindex" />' : "", noindex ? "" : jsonLd(route, meta)]
    .filter(Boolean)
    .join("\n    ");
  out = out.replace("</head>", `    ${headExtra}\n  </head>`);
  set(/<div id="root"><\/div>/, `<div id="root">${html}</div>`);
  return out;
}

function write(rel, content) {
  const file = path.join(dist, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

for (const route of routes) {
  const { html, meta } = await render(route.path);
  if (!meta?.title || !meta?.description) throw new Error(`prerender: ${route.path} has no usePageMeta()`);
  const file = route.path === "/" ? "index.html" : `${route.path.slice(1)}.html`;
  write(file, page(html, meta, route));
  console.log(`prerendered ${route.path} -> ${file} (${Math.round(html.length / 1024)} KB of HTML)`);
}

const nf = await render("/404");
write("404.html", page(nf.html, nf.meta, null, { noindex: true }));
console.log("prerendered 404.html");

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((r) => `  <url><loc>${SITE}${r.path === "/" ? "/" : r.path}</loc><lastmod>${today}</lastmod><priority>${r.priority}</priority></url>`)
  .join("\n")}
</urlset>
`;
write("sitemap.xml", sitemap);
console.log(`sitemap.xml: ${routes.length} URLs`);

fs.rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });
