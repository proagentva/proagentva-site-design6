import "@fontsource-variable/inter";
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "@/App.jsx";
import { matchRoute } from "@/routes";
import { initAnalytics } from "@/lib/analytics";
import "@/index.css";

// Load the current page's chunk first, then render. The prerendered HTML stays
// on screen until this render replaces it, so there is no blank frame.
const route = matchRoute(window.location.pathname);
route.load().then((mod) => {
  ReactDOM.createRoot(document.getElementById("root")).render(
    <BrowserRouter>
      <App preloaded={{ [route.path]: mod.default }} />
    </BrowserRouter>
  );
  initAnalytics();
});
