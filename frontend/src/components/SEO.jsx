import { BING_SITE_VERIFICATION, GOOGLE_SITE_VERIFICATION, SOCIAL_IMAGE, absoluteUrl, company } from "../config/site";
import { breadcrumbSchema, organizationSchema, pageSchema, websiteSchema } from "../seo/schema";

const googleVerification = import.meta.env.VITE_GOOGLE_SITE_VERIFICATION || GOOGLE_SITE_VERIFICATION;
const bingVerification = import.meta.env.VITE_BING_SITE_VERIFICATION || BING_SITE_VERIFICATION;

/* Page metadata and structured data. React 19 moves <title>, <meta> and <link>
   into <head> by itself, in the browser and in the pre-built HTML.

   path         page address, e.g. "/services" (required for indexable pages)
   noindex      keep the page out of search results
   breadcrumbs  same array the visible <Breadcrumbs> receives
   schema       extra JSON-LD nodes for this page */
export default function SEO({ title, description, path, image, type = "website", pageType, noindex = false, breadcrumbs, schema = [] }) {
  const url = path && absoluteUrl(path);
  const imageUrl = absoluteUrl(image || SOCIAL_IMAGE.path);
  const graph = path && {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema(),
      websiteSchema(),
      pageSchema({ path, title, description, type: pageType, hasBreadcrumbs: Boolean(breadcrumbs) }),
      ...(breadcrumbs ? [breadcrumbSchema(path, breadcrumbs)] : []),
      ...schema,
    ],
  };

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noindex ? "noindex, follow" : "index, follow, max-image-preview:large"} />
      {url && !noindex && <link rel="canonical" href={url} />}

      <meta property="og:site_name" content={company.name} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {url && <meta property="og:url" content={url} />}
      <meta property="og:image" content={imageUrl} />
      {!image && <meta property="og:image:width" content={String(SOCIAL_IMAGE.width)} />}
      {!image && <meta property="og:image:height" content={String(SOCIAL_IMAGE.height)} />}
      {!image && <meta property="og:image:alt" content={SOCIAL_IMAGE.alt} />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      {path === "/" && googleVerification && <meta name="google-site-verification" content={googleVerification} />}
      {path === "/" && bingVerification && <meta name="msvalidate.01" content={bingVerification} />}

      {graph && !noindex && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
        />
      )}
    </>
  );
}
