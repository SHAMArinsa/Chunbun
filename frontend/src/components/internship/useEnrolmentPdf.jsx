import { useEffect, useRef, useState } from "react";

import EnrolmentFormPages from "./EnrolmentFormPages";
import { downloadEnrolmentPdf } from "../../utils/enrolmentPdf";

/* Creates the personalised enrolment PDF for a programme + payment plan.
   While downloading, an off-screen copy of the form is rendered (`offscreenForm`),
   then turned into the PDF. Used by the fee box and the enrolment page. */
export default function useEnrolmentPdf(programme, planId, region) {
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");
  const formRef = useRef(null);

  useEffect(() => {
    if (!downloading) return undefined;
    let cancelled = false;
    // setTimeout (not requestAnimationFrame) so it also runs in background tabs.
    const timer = setTimeout(async () => {
      try {
        await downloadEnrolmentPdf(formRef.current, programme, planId, region);
      } catch {
        if (!cancelled) setError("Your PDF could not be created. Please use “Preview the form first” and print or save it from there.");
      } finally {
        if (!cancelled) setDownloading(false);
      }
    });
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [downloading, programme, planId, region]);

  const start = () => {
    setError("");
    setDownloading(true);
  };

  const offscreenForm = downloading ? (
    <div aria-hidden="true" style={{ position: "fixed", left: -10000, top: 0, pointerEvents: "none" }}>
      <EnrolmentFormPages ref={formRef} programme={programme} planId={planId} region={region} gap={0} />
    </div>
  ) : null;

  return { downloading, error, clearError: () => setError(""), start, offscreenForm };
}
