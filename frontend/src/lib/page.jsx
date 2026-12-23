import { lazy, useState } from "react";

/* A page whose code is downloaded only when it is needed.
   `preload` fetches it ahead of time, so the first page can take over the
   finished HTML at once (main.jsx) and the build can render it (entry-server.jsx). */
export function page(load) {
  let ready;
  const preload = () => load().then((module) => { ready = module.default; });
  const Later = lazy(load);

  function Page() {
    const [View] = useState(() => ready || Later);
    return <View />;
  }
  Page.preload = preload;
  return Page;
}
