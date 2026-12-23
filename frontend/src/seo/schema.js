/* JSON-LD builders. Nodes reference each other by @id.
   Never add ratings, reviews, awards, certifications or dates here
   unless they are verified and visible on the page. */
import { SOCIAL_IMAGE, SITE_URL, absoluteUrl, company, founders } from "../config/site";

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const ref = (id) => ({ "@id": id });

export const organizationSchema = () => ({
  "@type": "Organization",
  "@id": ORG_ID,
  name: company.name,
  legalName: company.legalName,
  url: `${SITE_URL}/`,
  logo: { "@type": "ImageObject", "@id": `${SITE_URL}/#logo`, url: absoluteUrl("/arinsa-logo.png"), width: 512, height: 512 },
  image: absoluteUrl(SOCIAL_IMAGE.path),
  description: company.description,
  email: company.email,
  telephone: company.telephone,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.address.street,
    addressLocality: company.address.locality,
    postalCode: company.address.postalCode,
    addressRegion: company.address.region,
    addressCountry: company.address.country,
  },
  contactPoint: { "@type": "ContactPoint", contactType: "sales", email: company.email, telephone: company.telephone },
  knowsAbout: company.expertise,
  sameAs: [company.linkedin],
});

export const websiteSchema = () => ({
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: company.name,
  inLanguage: "en",
  publisher: ref(ORG_ID),
});

export const pageSchema = ({ path, title, description, type = "WebPage", hasBreadcrumbs }) => ({
  "@type": type,
  "@id": `${absoluteUrl(path)}#webpage`,
  url: absoluteUrl(path),
  name: title,
  description,
  inLanguage: "en",
  isPartOf: ref(WEBSITE_ID),
  about: ref(ORG_ID),
  ...(hasBreadcrumbs && { breadcrumb: ref(`${absoluteUrl(path)}#breadcrumb`) }),
});

/* items: [{ label, to }] in the same shape the visible Breadcrumbs use. */
export const breadcrumbSchema = (path, items) => ({
  "@type": "BreadcrumbList",
  "@id": `${absoluteUrl(path)}#breadcrumb`,
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.label,
    item: absoluteUrl(item.to || path),
  })),
});

export const serviceSchema = (service, path) => ({
  "@type": "Service",
  "@id": `${absoluteUrl(path)}#service`,
  name: service.name,
  serviceType: service.name,
  category: service.categoryName,
  description: service.shortDescription,
  url: absoluteUrl(path),
  provider: ref(ORG_ID),
});

export const articleSchema = (article, path) => ({
  "@type": "TechArticle",
  "@id": `${absoluteUrl(path)}#article`,
  headline: article.title,
  description: article.excerpt,
  image: absoluteUrl(article.shareImage),
  keywords: article.tags.join(", "),
  inLanguage: "en",
  ...(article.published && { datePublished: article.published }),
  author: article.reviewed ? { "@type": "Person", name: article.author, worksFor: ref(ORG_ID) } : ref(ORG_ID),
  publisher: ref(ORG_ID),
  mainEntityOfPage: ref(`${absoluteUrl(path)}#webpage`),
});

export const founderSchemas = () =>
  founders.map((person) => ({
    "@type": "Person",
    name: person.name,
    jobTitle: person.role,
    worksFor: ref(ORG_ID),
    sameAs: [person.linkedin],
  }));

export const faqSchema = (path, items) => ({
  "@type": "FAQPage",
  "@id": `${absoluteUrl(path)}#faq`,
  mainEntity: items.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: Array.isArray(answer) ? answer.join(" ") : answer },
  })),
});
