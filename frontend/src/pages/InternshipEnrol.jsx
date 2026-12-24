import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, ChevronRight, Mail } from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import FlexiblePay from "../components/internship/FlexiblePay";
import { DEFAULT_REGION, RECRUITMENT_EMAIL, getPlan, getRegion, programmeFees, programmeOrder } from "../data/paymentPlans";

/* Enrolment & payment page: choose a programme and payment option,
   confirm it, and download the personalised enrolment form.
   Reached from every "Download enrolment form" / payment-option link.
   URL: /internship/enrol?programme=advanced|career&plan=full|2|3|4&region=international */
export default function InternshipEnrol() {
  const [params, setParams] = useSearchParams();
  const programme = programmeFees[params.get("programme")] ? params.get("programme") : programmeOrder[0];
  const planParam = params.get("plan");
  const initialPlan = getPlan(programme, planParam) ? planParam : undefined;

  const region = getRegion(params.get("region"));

  const updateUrl = (nextProgramme, nextPlan, nextRegion = region) => {
    const next = new URLSearchParams({ programme: nextProgramme });
    if (nextPlan) next.set("plan", nextPlan);
    if (nextRegion !== DEFAULT_REGION) next.set("region", nextRegion);
    setParams(next, { replace: true });
  };

  return (
    <>
      <SEO
        title="Internship Enrolment & Payment Options | ARINSA AI MINDS"
        description="Choose your ARINSA AI MINDS internship, pick full payment or an instalment plan, and download your personalised enrolment form."
        path="/internship/enrol"
        noindex
      />
      <Navbar />

      <main>
        <section className="relative overflow-hidden bg-[#031534] text-white">
          <div className="absolute inset-0 opacity-70 [background-image:radial-gradient(circle_at_78%_20%,rgba(37,99,235,.45),transparent_25%),radial-gradient(circle_at_4%_90%,rgba(80,73,255,.4),transparent_30%)]" />
          <div className="relative max-w-[1100px] mx-auto px-6 py-10 md:py-12">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-blue-100/80">
              <Link to="/internship" className="hover:text-white">Internship</Link>
              <ChevronRight size={14} />
              <span className="text-white font-semibold">Enrol &amp; payment</span>
            </nav>
            <h1 className="text-3xl md:text-4xl font-bold mt-3">Enrol in your internship</h1>
            <p className="max-w-2xl text-blue-100/90 leading-7 mt-3">
              Pick your programme and payment option, confirm your choice and download your enrolment form.
              Then mail it to{" "}
              <a href={`mailto:${RECRUITMENT_EMAIL}`} className="font-semibold text-white underline underline-offset-4">
                {RECRUITMENT_EMAIL}
              </a>
              .
            </p>
            <div className="flex flex-wrap gap-3 mt-6">
              <Link
                to="/internship"
                className="inline-flex items-center gap-2 border border-white/40 hover:bg-white/10 rounded-lg px-4 py-2.5 text-sm font-bold transition-colors"
              >
                <ArrowLeft size={16} /> Back to programmes
              </Link>
              <a
                href={`mailto:${RECRUITMENT_EMAIL}?subject=${encodeURIComponent("Internship – Enquiry")}`}
                className="inline-flex items-center gap-2 border border-white/40 hover:bg-white/10 rounded-lg px-4 py-2.5 text-sm font-bold transition-colors"
              >
                <Mail size={16} /> Mail us to enquire
              </a>
            </div>
          </div>
        </section>

        <FlexiblePay
          programme={programme}
          initialPlan={initialPlan}
          region={region}
          onRegionChange={(nextRegion, planId) => updateUrl(programme, planId, nextRegion)}
          onProgrammeChange={(slug) => updateUrl(slug)}
          onPlanChange={(planId) => updateUrl(programme, planId)}
        />
      </main>

      <Footer />
    </>
  );
}
