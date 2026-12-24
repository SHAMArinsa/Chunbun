import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, Download, Loader2, Printer } from "lucide-react";

import SEO from "../components/SEO";
import EnrolmentFormPages, { A4_HEIGHT, A4_WIDTH } from "../components/internship/EnrolmentFormPages";
import { getPlan, getRegion, programmeFees } from "../data/paymentPlans";
import { downloadEnrolmentPdf } from "../utils/enrolmentPdf";

const PAGE_GAP = 24;

/* Fits the fixed-size A4 pages into the width actually available. */
function usePageScale(boxRef, enabled) {
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const box = boxRef.current;
    if (!enabled || !box) return undefined;
    const update = () => setScale(Math.min(1, box.clientWidth / A4_WIDTH));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(box);
    return () => observer.disconnect();
  }, [boxRef, enabled]);
  return scale;
}

export default function InternshipEnrolmentForm() {
  const [params] = useSearchParams();
  const programme = params.get("programme");
  const planId = params.get("plan");
  const region = getRegion(params.get("region"));
  const valid = Boolean(programmeFees[programme] && getPlan(programme, planId));

  const formRef = useRef(null);
  const boxRef = useRef(null);
  const scale = usePageScale(boxRef, valid);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");

  const download = async () => {
    setDownloading(true);
    setError("");
    try {
      await downloadEnrolmentPdf(formRef.current, programme, planId, region);
    } catch {
      setError("Your PDF could not be created. Please use Print and choose “Save as PDF”.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <>
      <SEO
        title="Internship Enrolment & Payment Plan Form | ARINSA AI MINDS"
        description="Your personalised ARINSA AI MINDS internship enrolment and payment plan form."
        path="/internship/enrolment-form"
        noindex
      />

      <div className="print:hidden sticky top-0 z-10 bg-[#0B0B0C] text-white">
        <div className="max-w-[860px] mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <Link to={valid ? `/internship/enrol?programme=${programme}&plan=${planId}${region === "international" ? "&region=international" : ""}` : "/internship/enrol"} className="text-sm flex items-center gap-2 text-white/80 hover:text-white">
            <ArrowLeft size={16} /> Back to payment plans
          </Link>
          {valid && (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="rounded-lg border border-white/30 hover:bg-white/10 font-bold text-sm px-4 py-2 flex items-center gap-2"
              >
                <Printer size={16} /> Print
              </button>
              <button
                type="button"
                onClick={download}
                disabled={downloading}
                className="rounded-lg bg-[#E5B94B] hover:bg-[#f0c95e] disabled:opacity-60 text-black font-bold text-sm px-4 py-2 flex items-center gap-2"
              >
                {downloading ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
                {downloading ? "Creating PDF…" : "Download PDF"}
              </button>
            </div>
          )}
        </div>
        {error && <p role="alert" className="max-w-[860px] mx-auto px-4 pb-3 text-sm text-red-300">{error}</p>}
      </div>

      <main className="bg-slate-200 print:bg-white min-h-screen py-6 print:py-0">
        {valid ? (
          <div
            ref={boxRef}
            className="enrolment-preview mx-auto overflow-hidden print:!h-auto print:overflow-visible"
            style={{ width: `min(${A4_WIDTH}px, calc(100% - 32px))`, height: (A4_HEIGHT * 2 + PAGE_GAP) * scale }}
          >
            <div className="origin-top-left print:!transform-none" style={{ transform: `scale(${scale})`, width: A4_WIDTH }}>
              <EnrolmentFormPages ref={formRef} programme={programme} planId={planId} region={region} gap={PAGE_GAP} />
            </div>
          </div>
        ) : (
          <div className="max-w-md mx-auto mt-16 px-6 text-center">
            <h1 className="text-2xl font-bold text-[#071B3B]">Choose your plan first</h1>
            <p className="text-slate-600 mt-3 leading-7">
              Your enrolment form is created from your selection. Pick your internship programme and payment plan, confirm it, and then download your form.
            </p>
            <Link
              to="/internship/enrol"
              className="inline-flex mt-6 rounded-xl bg-[#0B0B0C] text-white font-bold px-5 py-3"
            >
              Go to payment plans
            </Link>
          </div>
        )}
      </main>
    </>
  );
}
