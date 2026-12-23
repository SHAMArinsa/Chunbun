/* eslint-disable react-refresh/only-export-components */
/* Used only by scripts/prerender.mjs during the build. */
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";

import App from "./App";

export { indexablePaths, unlistedPaths, hiddenPaths, redirects, llmsText } from "./seo/pages";
export { SITE_URL } from "./config/site";

export const render = (path) =>
  renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </StrictMode>
  );
