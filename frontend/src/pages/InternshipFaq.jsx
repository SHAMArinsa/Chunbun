import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import { Breadcrumbs, FAQ } from "../components/services/ServiceUI";
import { internshipFaq } from "../data/internshipFaq";

const breadcrumbs = [{ label: "Home", to: "/" }, { label: "Internship", to: "/internship" }, { label: "Questions" }];

export default function InternshipFaq() {
  return (
    <>
      <SEO
        title="Internship FAQ: Eligibility, Work and Certificate | ARINSA AI MINDS"
        description="Answers about the ARINSA AI MINDS 12-week and 24-week remote internships: who can join, the work, time needed, feedback, certificate and enrolment."
        path="/internship/faq"
        breadcrumbs={breadcrumbs}
      />
      <Navbar />
      <main className="py-16 md:py-20 bg-white">
        <div className="max-w-[900px] mx-auto px-6 text-[#071B3B]">
          <Breadcrumbs items={breadcrumbs} />
          <h1 className="text-4xl md:text-5xl font-bold mt-6">Internship questions</h1>
          <p className="text-slate-600 mt-4 leading-7">About the 12-week Advanced Internship and the 24-week Career Internship.</p>
          <FAQ items={internshipFaq} />
          <p className="mt-10 text-slate-600">
            Something else? Mail{" "}
            <a href="mailto:recruitment@arinsaaiminds.com" className="font-semibold text-[#1559bd] underline">recruitment@arinsaaiminds.com</a>{" "}
            or go back to the <Link to="/internship" className="font-semibold text-[#1559bd] underline">programmes</Link>.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
