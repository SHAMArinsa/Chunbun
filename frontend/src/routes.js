import { matchPath } from "react-router-dom";
import { page } from "./lib/page";

/* [address, source file, page]. The build reads the source file name to tell
   the browser which page code to fetch first (scripts/prerender.mjs).
   Order does not matter, except that "*" comes last. */
const ServiceDetail = page(() => import("./pages/services/ServiceDetail"));
const BlogCategory = page(() => import("./pages/BlogCategory"));
const LegalPage = page(() => import("./pages/LegalPage"));

export const routes = [
  ["/", "src/components/Home.jsx", page(() => import("./components/Home"))],
  ["/about", "src/pages/About.jsx", page(() => import("./pages/About"))],
  ["/how-we-work", "src/pages/HowWeWork.jsx", page(() => import("./pages/HowWeWork"))],
  ["/services", "src/pages/ServicesV2.jsx", page(() => import("./pages/ServicesV2"))],
  ["/services/:categorySlug", "src/pages/services/ServiceCategory.jsx", page(() => import("./pages/services/ServiceCategory"))],
  ["/services/:categorySlug/:serviceSlug", "src/pages/services/ServiceDetail.jsx", ServiceDetail],
  ["/industries", "src/pages/IndustriesV2.jsx", page(() => import("./pages/IndustriesV2"))],
  ["/industries/:industrySlug", "src/pages/IndustryDetail.jsx", page(() => import("./pages/IndustryDetail"))],
  ["/case-studies", "src/pages/CaseStudies.jsx", page(() => import("./pages/CaseStudies"))],
  ["/case-studies/:slug", "src/pages/CaseStudyDetail.jsx", page(() => import("./pages/CaseStudyDetail"))],
  ["/blog", "src/pages/Blog.jsx", page(() => import("./pages/Blog"))],
  ["/blog/category/:categorySlug", "src/pages/BlogCategory.jsx", BlogCategory],
  ["/blog/tag/:tagSlug", "src/pages/BlogCategory.jsx", BlogCategory],
  ["/blog/:slug", "src/pages/ArticleDetail.jsx", page(() => import("./pages/ArticleDetail"))],
  ["/internship", "src/pages/InternshipPrograms.jsx", page(() => import("./pages/InternshipPrograms"))],
  ["/internship/faq", "src/pages/InternshipFaq.jsx", page(() => import("./pages/InternshipFaq"))],
  ["/internship/enrol", "src/pages/InternshipEnrol.jsx", page(() => import("./pages/InternshipEnrol"))],
  ["/internship/enrolment-form", "src/pages/InternshipEnrolmentForm.jsx", page(() => import("./pages/InternshipEnrolmentForm"))],
  ["/contact", "src/pages/Contact.jsx", page(() => import("./pages/Contact"))],
  ["/capture-expert", "src/pages/CaptureExpert.jsx", page(() => import("./pages/CaptureExpert"))],
  ["/faq", "src/pages/Answers.jsx", page(() => import("./pages/Answers"))],
  ["/privacy-policy", "src/pages/LegalPage.jsx", LegalPage],
  ["/terms-of-service", "src/pages/LegalPage.jsx", LegalPage],
  ["/cookie-policy", "src/pages/LegalPage.jsx", LegalPage],
  ["*", "src/pages/NotFound.jsx", page(() => import("./pages/NotFound"))],
];

export const pageRedirects = {
  "/internship/register": "/contact",
  "/internship/basic": "/internship",
  "/internship/professional": "/internship",
  "/internship/premium": "/internship",
};

export const findRoute = (pathname) => {
  const address = pageRedirects[pathname] || pathname;
  return routes.find(([path]) => path !== "*" && matchPath(path, address)) || routes.at(-1);
};
