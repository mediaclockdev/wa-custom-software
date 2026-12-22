import NotFound from "@layouts/404";
import About from "@layouts/About";
import GSAPWrapper from "@layouts/components/GSAPWrapper";
import Contact from "@layouts/Contact";
import Default from "@layouts/Default";
import Service from "@layouts/Service";

import { getRegularPage, getSinglePage } from "@lib/contentParser";
import JsonLd from "@layouts/components/JsonLd";
import {
  breadcrumbSchema,
  faqSchema,
  graph,
  serviceName,
  serviceSchema,
  webPageSchema,
} from "@lib/utils/schema";
import { buildMetadata, excerpt } from "@lib/utils/seo";
import { notFound } from "next/navigation";

// Only the pages in /content exist; anything else is a real 404 (not a soft 404).
export const dynamicParams = false;

// SEO fields shared by the <head> metadata and the JSON-LD schema.
const seoFields = (slug, { frontmatter, content }) => ({
  title: frontmatter.title,
  meta_title: frontmatter.meta_title || frontmatter.seo_title,
  description: frontmatter.description || excerpt(content),
  image: frontmatter.image || frontmatter.banner?.image,
  canonical: frontmatter.canonical,
  noindex: frontmatter.noindex,
  path: `/${slug}`,
});

const pageType = { about: "AboutPage", contact: "ContactPage" };

export async function generateMetadata({ params }) {
  const { regular } = params;
  return buildMetadata(seoFields(regular, await getRegularPage(regular)));
}

// for all regular pages
const RegularPages = async ({ params }) => {
  const { regular } = params;
  if (!getSinglePage("content").some((page) => page.slug === regular)) {
    notFound();
  }
  const pageData = await getRegularPage(regular);
  const { layout, faq, services } = pageData.frontmatter;
  const seo = seoFields(regular, pageData);
  const name = seo.meta_title || seo.title;
  const crumbs = [{ name: serviceName(seo.path, seo.title), path: seo.path }];

  return (
    <GSAPWrapper>
      {!seo.noindex && (
        <JsonLd
          data={graph(
            webPageSchema({
              ...seo,
              title: name,
              type: pageType[layout] || "WebPage",
              crumbs,
              isService: layout === "service",
            }),
            breadcrumbSchema(seo.path, crumbs),
            layout === "service" && 
              serviceSchema({ ...seo, name: crumbs[0].name, services }),
            faqSchema(seo.path, faq),
          )}
        />
      )}
      {layout === "404" ? (
        <NotFound data={pageData} />
      ) : layout === "about" ? (
        <About data={pageData} />
      ) : layout === "contact" ? (
        <Contact data={pageData} />
      ) : layout === "service" ? (
        <Service data={pageData} name={crumbs[0].name.replace(" in Perth", "")} />
      ) : (
        <Default data={pageData} />
      )}
    </GSAPWrapper>
  );
};
export default RegularPages;

export async function generateStaticParams() {
  const slugs = getSinglePage("content");
  return slugs.map((item) => ({
    regular: item.slug,
  }));
}
