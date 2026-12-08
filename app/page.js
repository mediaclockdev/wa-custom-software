import GSAPWrapper from "@layouts/components/GSAPWrapper";
import ServicePanel from "@layouts/components/ServicePanel";
import Expertise from "@layouts/partials/Expertise";
import Faq from "@layouts/partials/Faq";
import Features from "@layouts/partials/Features";
import PageProcess from "@layouts/partials/PageProcess";
import Hero from "@layouts/service/Hero";
import { getListPage } from "@lib/contentParser";
import JsonLd from "@layouts/components/JsonLd";
import { faqSchema, graph, webPageSchema } from "@lib/utils/schema";
import { buildMetadata } from "@lib/utils/seo";

export async function generateMetadata() {
  const { frontmatter } = await getListPage("content/_index.md");
  return buildMetadata({
    title: frontmatter.meta_title,
    description: frontmatter.meta_description || frontmatter.banner?.description,
    image: frontmatter.banner?.image,
    path: "/",
  });
}

const Home = async () => {
  const homepage = await getListPage("content/_index.md");
  const { frontmatter } = homepage;
  const { banner, services, features, process, expertise, faq } = frontmatter;

  return (
    <GSAPWrapper>
      <JsonLd
        data={graph(
          webPageSchema({
            path: "/",
            title: frontmatter.meta_title,
            description: frontmatter.meta_description,
            image: banner?.image,
          }),
          faqSchema("/", faq),
        )}
      />
      <Hero banner={banner} />
      <Features features={features} />
      <ServicePanel services={services} />
      <PageProcess process={process} />
      <Expertise expertise={expertise} />
      <Faq faq={faq} />
    </GSAPWrapper>
  );
};

export default Home;
