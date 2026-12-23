import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import { findRoute } from "./routes";
import "./index.css";

const container = document.getElementById("root");
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

/* The build stores a finished copy of each page (scripts/prerender.mjs).
   React takes that copy over when it matches this address. The 404 page
   ("*") matches any address, because the server only sends it for unknown ones.
   Addresses with ?options are rendered afresh, since the copy has no options. */
const builtFor = container.dataset.path;
const pathname = window.location.pathname.replace(/(.)\/$/, "$1");

function start() {
  if (builtFor && (builtFor === "*" || builtFor === pathname) && !window.location.search) {
    hydrateRoot(container, app);
  } else {
    document.head.querySelectorAll("[data-page-head]").forEach((element) => element.remove());
    container.replaceChildren();
    createRoot(container).render(app);
  }
}

/* After a new release the old page files are gone. A visitor who still has the
   site open gets the new version by loading the page again, at most once a minute. */
window.addEventListener("vite:preloadError", () => {
  const last = Number(sessionStorage.getItem("reloaded-at"));
  if (Date.now() - last < 60000) return;
  sessionStorage.setItem("reloaded-at", String(Date.now()));
  window.location.reload();
});

/* Fetch a page's code when the visitor points at its link, so it opens at once. */
const prepare = (event) => {
  const link = event.target.closest?.('a[href^="/"]');
  if (link) findRoute(new URL(link.href).pathname)[2].preload().catch(() => {});
};
document.addEventListener("pointerover", prepare, { passive: true });
document.addEventListener("focusin", prepare);

/* If the code cannot be fetched, the finished HTML stays and its links still work. */
findRoute(pathname)[2].preload().then(start);
