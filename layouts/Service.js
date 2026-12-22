import ServiceIntro from "@layouts/partials/ServiceIntro";
import WhyChooseUs from "@layouts/partials/WhyChooseUs";
import Process from "@layouts/partials/Process";
import ServiceValue from "@layouts/partials/ServiceValue";
import Industries from "@layouts/partials/Industries";
import TechStack from "@layouts/partials/TechStack";
import Faq from "@layouts/partials/Faq";
import RelatedServices from "@layouts/partials/RelatedServices";
import ServiceFeatures from "@layouts/partials/ServiceFeatures";
import HeroService from "./service/HeroService";

// In page order. "prop" is both the section's prop and its key in content/*.md.
const SECTIONS = [
  { Component: TechStack, prop: "technologies" },
  { Component: ServiceIntro, prop: "intro" },
  { Component: ServiceFeatures, prop: "services" },
  { Component: WhyChooseUs, prop: "why" },
  { Component: Process, prop: "process" },
  { Component: ServiceValue, prop: "value" },
  { Component: Industries, prop: "industries" },
  { Component: Faq, prop: "faq" },
  { Component: RelatedServices, prop: "related" },
];

// Service pages don't all have the same sections, so white and light alternate over the ones
// a page has, ending on light above the white footer. To choose a tone yourself, add it to
// that page's content file:
//   tones:
//     faq: white
const Service = ({ data, name }) => {
  const { frontmatter } = data;
  const sections = SECTIONS.filter(({ prop }) => frontmatter[prop]);

  return (
    <>
      <HeroService banner={frontmatter.banner} name={name} />
      {sections.map(({ Component, prop }, i) => {
        const autoTone = (sections.length - i) % 2 ? "light" : "white";
        return (
          <Component
            key={prop}
            tone={frontmatter.tones?.[prop] || autoTone}
            {...{ [prop]: frontmatter[prop] }}
          />
        );
      })}
    </>
  );
};

export default Service;
