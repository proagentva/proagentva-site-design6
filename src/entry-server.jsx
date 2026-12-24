import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";
import { matchRoute } from "./routes";
import { ssrMeta } from "./lib/ssrMeta";

// Used only by scripts/prerender.mjs at build time.
export async function render(url) {
  const route = matchRoute(url);
  const mod = await route.load();
  ssrMeta.current = null;
  const html = renderToString(
    <StaticRouter location={url}>
      <App preloaded={{ [route.path]: mod.default }} />
    </StaticRouter>
  );
  return { html, meta: ssrMeta.current };
}

export { routes } from "./routes";
