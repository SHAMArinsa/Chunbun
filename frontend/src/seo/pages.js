/* Every address the site serves, taken from the same data the pages use.
   The build creates a page, and a sitemap entry, for each one.
   A new service, industry, article or case study is picked up automatically.
   A new page added to App.jsx must also be added here. */
import { SITE_URL, company } from "../config/site";
import { allServices, categories, legacyServiceRoutes } from "../data/services";
import { serviceGuides } from "../data/serviceContent";
import { industryGuides } from "../data/industryContent";
import { industryBySlug, industryRedirects } from "../data/industries";
import { blogCategories, publishedArticles } from "../data/blog";
import { caseStudies } from "../data/caseStudies";

const reviewed = (article) => article.reviewed;
const hasArticles = (category) => publishedArticles.some((article) => article.category === category.slug && reviewed(article));
const servicePath = (service) => `/services/${service.categorySlug}/${service.slug}`;
const isWritten = (service) => Boolean(serviceGuides[service.slug]);
const industrySlugs = Object.keys(industryBySlug);
const tagSlug = (tag) => tag.toLowerCase().replaceAll(" ", "-");

/* In the sitemap and open to search engines. */
export const indexablePaths = [
  "/",
  "/about",
  "/how-we-work",
  "/services",
  ...categories.map((category) => `/services/${category.slug}`),
  ...allServices.filter(isWritten).map(servicePath),
  "/industries",
  ...industrySlugs.filter((slug) => industryGuides[slug]).map((slug) => `/industries/${slug}`),
  "/case-studies",
  ...caseStudies.map((study) => `/case-studies/${study.slug}`),
  "/blog",
  ...publishedArticles.filter(reviewed).map((article) => `/blog/${article.slug}`),
  ...blogCategories.filter(hasArticles).map((category) => `/blog/category/${category.slug}`),
  "/faq",
  "/internship",
  "/internship/faq",
  "/contact",
  "/privacy-policy",
  "/terms-of-service",
  "/cookie-policy",
];

/* Existing page that stays available as it was, but is outside the scope of
   the corporate SEO work, so it is not listed in the sitemap or llms.txt. */
export const unlistedPaths = ["/capture-expert"];

/* Public, but marked noindex and left out of the sitemap. */
export const hiddenPaths = [
  "/internship/enrol",
  "/internship/enrolment-form",
  /* Not yet written in full: see docs/04-phase-2-plan.md. */
  ...allServices.filter((service) => !isWritten(service)).map(servicePath),
  ...industrySlugs.filter((slug) => !industryGuides[slug]).map((slug) => `/industries/${slug}`),
  ...publishedArticles.filter((article) => !reviewed(article)).map((article) => `/blog/${article.slug}`),
  ...blogCategories.filter((category) => !hasArticles(category)).map((category) => `/blog/category/${category.slug}`),
  ...[...new Set(publishedArticles.flatMap((article) => article.tags.map(tagSlug)))].map((tag) => `/blog/tag/${tag}`),
];

/* Must match "redirects" in vercel.json. The build stops if they differ. */
export const redirects = {
  ...Object.fromEntries(Object.entries(legacyServiceRoutes).map(([slug, target]) => [`/services/${slug}`, `/services/${target.join("/")}`])),
  ...Object.fromEntries(Object.entries(industryRedirects).map(([slug, target]) => [`/industries/${slug}`, `/industries/${target}`])),
  "/internship/register": "/contact",
  "/internship/basic": "/internship",
  "/internship/professional": "/internship",
  "/internship/premium": "/internship",
};

/* Optional, experimental file for AI assistants. It only repeats public facts. */
export const llmsText = () => {
  const link = (label, path, note) => `- [${label}](${SITE_URL}${path})${note ? `: ${note}` : ""}`;
  return `${[
    `# ${company.name}`,
    `> ${company.description}`,
    `Legal name: ${company.legalName}. Location: ${company.address.locality}, ${company.address.region}, India. Email: ${company.email}.`,
    `## Services\n${categories.map((item) => link(item.name, `/services/${item.slug}`, item.summary)).join("\n")}`,
    `## Service guides\n${allServices.filter(isWritten).map((item) => link(item.name, servicePath(item), serviceGuides[item.slug].description)).join("\n")}`,
    `## Company\n${[link("Questions and answers", "/faq"), link("About", "/about"), link("How we work", "/how-we-work"), link("Industries", "/industries"), link("Internship", "/internship"), link("Contact", "/contact")].join("\n")}`,
  ].join("\n\n")}\n`;
};
