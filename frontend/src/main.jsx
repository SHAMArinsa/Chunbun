import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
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

if (builtFor && (builtFor === "*" || builtFor === pathname) && !window.location.search) {
  hydrateRoot(container, app);
} else {
  document.head.querySelectorAll("[data-page-head]").forEach((element) => element.remove());
  container.replaceChildren();
  createRoot(container).render(app);
}
