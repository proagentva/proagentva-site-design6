import { useEffect } from "react";
import { ssrMeta } from "@/lib/ssrMeta";

const SITE_URL = "https://www.proagentva.com";
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

function upsertMeta(attr, key, content) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href) {
  let el = document.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

/**
 * Sets per-page title, description, canonical, and Open Graph/Twitter tags.
 * path should start with "/" (e.g. "/about"); use "" for the homepage.
 */
export default function usePageMeta({ title, description, path = "", image = DEFAULT_OG_IMAGE, schema }) {
  // During the build-time prerender there is no DOM: record the tags so the
  // prerender script can write them into each page's static HTML.
  if (typeof window === "undefined") ssrMeta.current = { title, description, path, image, schema };

  useEffect(() => {
    const url = `${SITE_URL}${path}`;

    if (title) document.title = title;
    if (description) upsertMeta("name", "description", description);

    upsertCanonical(url);

    upsertMeta("property", "og:url", url);
    if (title) upsertMeta("property", "og:title", title);
    if (description) upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:image", image);

    if (title) upsertMeta("name", "twitter:title", title);
    if (description) upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", image);
  }, [title, description, path, image]);
}
