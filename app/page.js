import GSAPWrapper from "@layouts/components/GSAPWrapper";
import ServicePanel from "@layouts/components/ServicePanel";
import CaseStudies from "@layouts/partials/CaseStudies";
import DiscoverySession from "@layouts/partials/DiscoverySession";
import EnquiryForm from "@layouts/partials/EnquiryForm";
import Expertise from "@layouts/partials/Expertise";
import Faq from "@layouts/partials/Faq";
import Features from "@layouts/partials/Features";
import PageProcess from "@layouts/partials/PageProcess";
import Platforms from "@layouts/partials/Platforms";
import TrustedBy from "@layouts/partials/TrustedBy";
import Hero from "@layouts/service/Hero";
import { getListPage } from "@lib/contentParser";
import JsonLd from "@layouts/components/JsonLd";
import { graph, webPageSchema } from "@lib/utils/schema";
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
  const { banner, trusted_by, case_studies, services, features, process, expertise, faq, discovery, platforms, enquiry } =
    frontmatter;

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
        )}
      />
      <Hero banner={banner} />
      <TrustedBy tone="white" trustedBy={trusted_by} />
      <CaseStudies tone="light" caseStudies={case_studies} />
      <Features tone="white" features={features} />
      <ServicePanel tone="white" services={services} />
      <PageProcess tone="light" process={process} />
      <DiscoverySession discovery={discovery} />
      <Expertise tone="white" expertise={expertise} />
      <Platforms tone="light" platforms={platforms} />
      <EnquiryForm tone="white" enquiry={enquiry} />
    </GSAPWrapper>
  );
};

export default Home;
