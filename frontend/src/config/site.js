/* Single source of truth for company facts used in metadata, structured data,
   the sitemap and llms.txt. Only add details that are verified and public. */

export const SITE_URL = "https://www.arinsaaiminds.com";

export const company = {
  name: "ARINSA AI MINDS",
  legalName: "ARINSA AI MINDS PRIVATE LIMITED",
  email: "info@arinsaaiminds.com",
  telephone: "+91-91237-45946",
  whatsapp: "+91 89618 22260",
  address: { street: "5 Baikuntha Ghosh Road, Kasba", locality: "Kolkata", postalCode: "700042", region: "West Bengal", country: "IN" },
  linkedin: "https://www.linkedin.com/company/arinsaaiminds",
  description:
    "ARINSA AI MINDS is a technology company in Kolkata, India, that builds AI and generative AI applications, AI automation, enterprise software, data engineering and cloud solutions for organizations.",
  expertise: [
    "Artificial Intelligence",
    "Generative AI",
    "AI Automation",
    "Enterprise Software",
    "Data Engineering",
    "Cloud Solutions",
    "Digital Transformation",
    "Product Engineering",
  ],
};

/* Opens a WhatsApp chat with the first message already written. */
export const whatsappUrl = `https://wa.me/${company.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Hello ARINSA AI MINDS, I would like to discuss a project.")}`;

export const founders = [
  { name: "Aritri Chakraborty", role: "Co-Founder & Director", linkedin: "https://www.linkedin.com/in/aritri-chakraborty-50a595267" },
  { name: "Sayan Banerjee", role: "Co-Founder & Director", linkedin: "https://www.linkedin.com/in/sayan-banerjee-886873126" },
];

export const SOCIAL_IMAGE = { path: "/social-card.jpg", width: 1200, height: 630, alt: "ARINSA AI MINDS: AI, automation, data and software engineering, Kolkata, India" };

export const absoluteUrl = (path = "/") => (/^https?:/.test(path) ? path : `${SITE_URL}${path === "/" ? "/" : path}`);

/* Proves to Google Search Console that this site is ours. It is public by design
   and must stay on the home page, or Google withdraws access to the search data. */
export const GOOGLE_SITE_VERIFICATION = "6WmGO16g7Er2R_YpKdoMBebP8ppDXfiPLgH4qkm5vPY";

/* The same proof for Bing Webmaster Tools. */
export const BING_SITE_VERIFICATION = "CDC2CBAB63370F786F62E75852B62C36";
