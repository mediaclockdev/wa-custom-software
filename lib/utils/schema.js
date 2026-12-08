// schema.org structured data (JSON-LD) builders. Every node has a stable @id so
// pages can reference the business and website instead of repeating them.
import config from "@config/config.json";
import social from "@config/social.json";
import { siteUrl } from "@lib/utils/seo";
import { plainify } from "@lib/utils/textConverter";

const ORG_ID = `${siteUrl}/#organization`;
const WEBSITE_ID = `${siteUrl}/#website`;
const LANG = "en-AU";

const abs = (path) =>
  !path ? undefined : /^https?:\/\//.test(path) ? path : `${siteUrl}${path.startsWith("/") ? "" : "/"}${path}`;
const pageUrl = (path) => (path === "/" ? `${siteUrl}/` : `${siteUrl}${path}`);
const text = (value) => plainify(value)?.replace(/\s+/g, " ").trim() || undefined;

const areaServed = [
  { "@type": "City", name: "Perth" },
  { "@type": "State", name: "Western Australia" },
];

// The business itself. Address/phone come from config.json -> contact_info.
export const organizationSchema = () => {
  const { phone, email } = config.contact_info;
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: config.site.title,
    url: `${siteUrl}/`,
    logo: { "@type": "ImageObject", url: abs(config.site.logo) },
    image: abs(config.metadata.meta_image),
    description: config.metadata.meta_description,
    telephone: `+61 ${phone.replace(/^0/, "")}`,
    email,
    address: {
      "@type": "PostalAddress",
      ...config.contact_info.postal_address,
      addressCountry: "AU",
    },
    areaServed,
    sameAs: [social.facebook, social.linkedin, social.instagram].filter(Boolean),
  };
};

export const websiteSchema = () => ({
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${siteUrl}/`,
  name: config.site.title,
  inLanguage: LANG,
  publisher: { "@id": ORG_ID },
});

// crumbs: [{ name, path }] after Home, e.g. [{ name: "Blog", path: "/posts" }]
export const breadcrumbSchema = (path, crumbs = []) => ({
  "@type": "BreadcrumbList",
  "@id": `${pageUrl(path)}#breadcrumb`,
  itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: text(c.name),
    item: pageUrl(c.path),
  })),
});

export const webPageSchema = ({ path, title, description, type = "WebPage", image, crumbs }) => ({
  "@type": type,
  "@id": `${pageUrl(path)}#webpage`,
  url: pageUrl(path),
  name: text(title),
  description: text(description),
  inLanguage: LANG,
  isPartOf: { "@id": WEBSITE_ID },
  about: { "@id": ORG_ID },
  ...(image && { primaryImageOfPage: { "@type": "ImageObject", url: abs(image) } }),
  ...(crumbs && { breadcrumb: { "@id": `${pageUrl(path)}#breadcrumb` } }),
});

export const serviceSchema = ({ path, name, description, image }) => ({
  "@type": "Service",
  "@id": `${pageUrl(path)}#service`,
  name: text(name),
  serviceType: text(name),
  description: text(description),
  url: pageUrl(path),
  ...(image && { image: abs(image) }),
  provider: { "@id": ORG_ID },
  areaServed,
});

// Only for FAQs that are visible on the page (Faq.js renders them all in the HTML).
export const faqSchema = (path, faq) =>
  faq?.list?.length
    ? {
        "@type": "FAQPage",
        "@id": `${pageUrl(path)}#faq`,
        mainEntity: faq.list
          .filter((item) => item.q && item.a)
          .map((item) => ({
            "@type": "Question",
            name: text(item.q),
            acceptedAnswer: { "@type": "Answer", text: text(item.a) },
          })),
      }
    : null;

export const blogPostingSchema = ({ path, title, description, image, date, author }) => ({
  "@type": "BlogPosting",
  "@id": `${pageUrl(path)}#article`,
  headline: text(title)?.slice(0, 110),
  description: text(description),
  ...(image && { image: [abs(image)] }),
  ...(date && { datePublished: new Date(date).toISOString(), dateModified: new Date(date).toISOString() }),
  ...(author?.name && { author: { "@type": "Person", name: author.name } }),
  publisher: { "@id": ORG_ID },
  mainEntityOfPage: { "@id": `${pageUrl(path)}#webpage` },
  inLanguage: LANG,
});

// One graph per page; null entries are dropped.
export const graph = (...nodes) => ({
  "@context": "https://schema.org",
  "@graph": nodes.filter(Boolean),
});
