// schema.org structured data (JSON-LD) builders. Every node has a stable @id so
// pages can reference the business and website instead of repeating them.
import config from "@config/config.json";
import social from "@config/social.json";
import { telHref } from "@lib/utils/phone";
import { siteUrl } from "@lib/utils/seo";
import { plainify } from "@lib/utils/textConverter";

const ORG_ID = `${siteUrl}/#organization`;
const WEBSITE_ID = `${siteUrl}/#website`;
const LANG = "en-AU";

const abs = (path) =>
  !path
    ? undefined
    : /^https?:\/\//.test(path)
      ? path
      : `${siteUrl}${path.startsWith("/") ? "" : "/"}${path}`;
const pageUrl = (path) => (path === "/" ? `${siteUrl}/` : `${siteUrl}${path}`);
const text = (value) =>
  plainify(value)?.replace(/\s+/g, " ").trim() || undefined;

const areaServed = [
  { "@type": "City", name: "Perth" },
  { "@type": "State", name: "Western Australia" },
];

// Service pages: name and path. Add a new service page here too.
const SERVICES = [
  ["Mobile App Development", "/mobile-app-development"],
  ["Android App Development", "/android-app-development"],
  ["iOS App Development", "/ios-app-development"],
  ["Custom Software Development", "/custom-software-development"],
  ["Web Development", "/web-development"],
  ["Web Design", "/web-design"],
  ["Digital Marketing", "/digital-marketing"],
];
const serviceType = (path) => SERVICES.find(([, p]) => p === path)?.[0];

// "Web Design in Perth", used for the service and its breadcrumb. Falls back to the page title.
export const serviceName = (path, title) =>
  serviceType(path) ? `${serviceType(path)} in Perth` : title;

const offerCatalog = (name, services) => ({
  "@type": "OfferCatalog",
  name,
  itemListElement: services.map((service) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", ...service },
  })),
});

// The business itself. Name, address, phone, map pin and hours come from config.json
// (site, contact_info). Keep them the same as the Google Business Profile, and the
// hours the same as business_hours in content/contact.md.
export const organizationSchema = () => {
  const { phone, email, geo, opening_hours, google_business_profile } =
    config.contact_info;
  const telephone = telHref(phone).replace("tel:", "");
  return {
    "@type": ["Organization", "ProfessionalService", "LocalBusiness"],
    "@id": ORG_ID,
    name: config.site.business_name,
    alternateName: config.site.title,
    url: `${siteUrl}/`,
    logo: {
      "@type": "ImageObject",
      "@id": `${siteUrl}/#logo`,
      url: abs(config.site.logo),
    },
    image: abs(config.metadata.meta_image),
    description: config.metadata.meta_description,
    telephone,
    email,
    address: {
      "@type": "PostalAddress",
      ...config.contact_info.postal_address,
      addressCountry: "AU",
    },
    geo: { "@type": "GeoCoordinates", ...geo },
    hasMap: google_business_profile,
    openingHoursSpecification: opening_hours.map(({ days, opens, closes }) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: days,
      opens,
      closes,
    })),
    areaServed,
    sameAs: [
      google_business_profile,
      social.facebook,
      social.linkedin,
      social.instagram,
    ].filter(Boolean),
    founder: { "@type": "Person", name: "Kiran Kumar Patel" },
    knowsAbout: SERVICES.map(([name]) => name),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone,
      email,
      areaServed: "AU",
      availableLanguage: "English",
    },
    hasOfferCatalog: offerCatalog(
      "Digital Services in Perth",
      SERVICES.map(([name, path]) => ({ name, url: pageUrl(path) })),
    ),
  };
};

export const websiteSchema = () => ({
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${siteUrl}/`,
  name: config.site.business_name,
  alternateName: config.site.title,
  inLanguage: LANG,
  publisher: { "@id": ORG_ID },
});

// crumbs: [{ name, path }] after Home, e.g. [{ name: "Blog", path: "/blog" }]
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

export const webPageSchema = ({
  path,
  title,
  description,
  type = "WebPage",
  image,
  crumbs,
  isService = false, // the page is about its service, not the business
}) => ({
  "@type": type,
  "@id": `${pageUrl(path)}#webpage`,
  url: pageUrl(path),
  name: text(title),
  description: text(description),
  inLanguage: LANG,
  isPartOf: { "@id": WEBSITE_ID },
  about: { "@id": isService ? `${pageUrl(path)}#service` : ORG_ID },
  ...(image && {
    primaryImageOfPage: { "@type": "ImageObject", url: abs(image) },
  }),
  ...(crumbs && { breadcrumb: { "@id": `${pageUrl(path)}#breadcrumb` } }),
});

// services: the "services" block of the page's content file, listed as its offers.
export const serviceSchema = ({ path, name, description, image, services }) => ({
  "@type": "Service",
  "@id": `${pageUrl(path)}#service`,
  name: text(name),
  serviceType: serviceType(path) || text(name),
  description: text(description),
  url: pageUrl(path),
  ...(image && { image: abs(image) }),
  provider: { "@id": ORG_ID },
  areaServed,
  ...(services?.list?.length && {
    hasOfferCatalog: offerCatalog(
      text(services.title),
      services.list.map((item) => ({ name: text(item.title) })),
    ),
  }),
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

export const blogPostingSchema = ({
  path,
  title,
  description,
  image,
  date,
}) => ({
  "@type": "BlogPosting",
  "@id": `${pageUrl(path)}#article`,
  headline: text(title)?.slice(0, 110),
  description: text(description),
  ...(image && { image: [abs(image)] }),
  ...(date && {
    datePublished: new Date(date).toISOString(),
    dateModified: new Date(date).toISOString(),
  }),
  author: { "@id": ORG_ID }, // posts are written by the business, not a named person
  publisher: { "@id": ORG_ID },
  mainEntityOfPage: { "@id": `${pageUrl(path)}#webpage` },
  inLanguage: LANG,
});

// One graph per page; null entries are dropped.
export const graph = (...nodes) => ({
  "@context": "https://schema.org",
  "@graph": nodes.filter(Boolean),
});
