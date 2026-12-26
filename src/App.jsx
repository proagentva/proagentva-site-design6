import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import { routes, notFoundRoute } from "./routes";

const lazyPages = new Map([...routes, notFoundRoute].map((r) => [r.path, lazy(r.load)]));

// `preloaded` holds the page component for the URL being opened, already loaded,
// so the first render (in the browser and in the prerender) never waits on a chunk.
export default function App({ preloaded = {} }) {
  const pageFor = (path) => {
    const Page = preloaded[path] || lazyPages.get(path);
    return <Page />;
  };

  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<div className="min-h-screen bg-[#0A0A0A]" />}>
        <Routes>
          {routes.map((r) => (
            <Route key={r.path} path={r.path} element={pageFor(r.path)} />
          ))}
          <Route path="*" element={pageFor("*")} />
        </Routes>
      </Suspense>
    </>
  );
}
