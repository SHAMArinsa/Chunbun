import { Suspense } from "react";
import { Navigate, Routes, Route } from "react-router-dom";

import ScrollToTop from "./components/ScrollToTop";
import WhatsAppButton from "./components/WhatsAppButton";
import { pageRedirects, routes } from "./routes";

function App() {
  return (
    <>
      <ScrollToTop />

      <Suspense fallback={null}>
        <Routes>
          {routes.map(([path, , Page]) => (
            <Route key={path} path={path} element={<Page key={path} />} />
          ))}
          {Object.entries(pageRedirects).map(([from, to]) => (
            <Route key={from} path={from} element={<Navigate to={to} replace />} />
          ))}
        </Routes>
      </Suspense>

      <WhatsAppButton />
    </>
  );
}

export default App;
