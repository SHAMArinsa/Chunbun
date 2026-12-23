import { Navigate, Routes, Route } from "react-router-dom";

import Home from "./components/Home";
import About from "./pages/About";
import Services from "./pages/ServicesV2";

import ServiceDetail from "./pages/services/ServiceDetail";
import ServiceCategory from "./pages/services/ServiceCategory";

import Industries from "./pages/IndustriesV2";
import IndustryDetail from "./pages/IndustryDetail";
import CaseStudies from "./pages/CaseStudies";
import CaseStudyDetail from "./pages/CaseStudyDetail";
import Blog from "./pages/Blog";
import ArticleDetail from "./pages/ArticleDetail";
import BlogCategory from "./pages/BlogCategory";
import HowWeWork from "./pages/HowWeWork";
import InternshipFaq from "./pages/InternshipFaq";
import InternshipPrograms from "./pages/InternshipPrograms";
import InternshipEnrolmentForm from "./pages/InternshipEnrolmentForm";
import InternshipEnrol from "./pages/InternshipEnrol";
import Contact from "./pages/Contact";
import CaptureExpert from "./pages/CaptureExpert";
import LegalPage from "./pages/LegalPage";
import Answers from "./pages/Answers";
import NotFound from "./pages/NotFound";

import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <>
      <ScrollToTop />

      <Routes>

        {/* Main Pages */}

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/how-we-work" element={<HowWeWork />} />

        <Route path="/services" element={<Services />} />

        <Route path="/industries" element={<Industries />} />
        <Route path="/industries/:industrySlug" element={<IndustryDetail />} />

        <Route
          path="/case-studies"
          element={<CaseStudies />}
        />
        <Route path="/case-studies/:slug" element={<CaseStudyDetail />} />

        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/category/:categorySlug" element={<BlogCategory />} />
        <Route path="/blog/tag/:tagSlug" element={<BlogCategory />} />
        <Route path="/blog/:slug" element={<ArticleDetail />} />

        <Route path="/internship" element={<InternshipPrograms />} />
        <Route path="/internship/register" element={<Navigate to="/contact" replace />} />
        <Route path="/internship/faq" element={<InternshipFaq />} />
        <Route path="/internship/enrol" element={<InternshipEnrol />} />
        <Route path="/internship/enrolment-form" element={<InternshipEnrolmentForm />} />
        <Route path="/internship/basic" element={<Navigate to="/internship" replace />} />
        <Route path="/internship/professional" element={<Navigate to="/internship" replace />} />
        <Route path="/internship/premium" element={<Navigate to="/internship" replace />} />

        <Route path="/contact" element={<Contact />} />
        <Route path="/capture-expert" element={<CaptureExpert />} />
        <Route path="/faq" element={<Answers />} />
        <Route path="/privacy-policy" element={<LegalPage />} />
        <Route path="/terms-of-service" element={<LegalPage />} />
        <Route path="/cookie-policy" element={<LegalPage />} />

        {/* Service Pages */}

        <Route path="/services/:categorySlug/:serviceSlug" element={<ServiceDetail />} />
        <Route path="/services/:categorySlug" element={<ServiceCategory />} />

        <Route path="*" element={<NotFound />} />

      </Routes>
    </>
  );
}

export default App;
