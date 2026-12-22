import Section from "@layouts/components/Section";
import SectionHeader from "@layouts/components/SectionHeader";
import menu from "@config/menu.json";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";

// Names come from the Services menu, so a page only lists links under "related" in content/*.md.
const services = menu.main
  .find((item) => item.name === "Services")
  .groups.flatMap((group) => group.items);

const RelatedServices = ({ related, tone }) => (
  <Section tone={tone}>
    <SectionHeader title={related.title} />

    <ul className="grid gap-3 md:grid-cols-3">
      {related.list.map((url) => (
        <li key={url}>
          <Link
            href={url}
            className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-5 text-lg font-semibold text-primary transition-colors duration-300 hover:border-secondary"
          >
            {services.find((service) => service.url === url).name}
            <FaArrowRight className="shrink-0 text-sm text-secondary transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </li>
      ))}
    </ul>
  </Section>
);

export default RelatedServices;
