import Section from "@layouts/components/Section";
import SectionHeader from "@layouts/components/SectionHeader";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";

// Project cards from case_studies in content/_index.md. A card shows its "Explore"
// row, and becomes clickable, only once the project has a "link". The images have a
// white background, which mix-blend-multiply turns into the panel colour.
const CaseStudies = ({ caseStudies, tone }) => {
  if (!caseStudies?.list?.length) return null;
  const { title, description, list } = caseStudies;

  return (
    <Section tone={tone}>
      <SectionHeader title={title} description={description} />

      <div className="mx-auto grid max-w-xl gap-4 lg:max-w-none lg:grid-cols-3">
        {list.map((project, i) => (
          <article
            key={project.title}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 transition-shadow duration-300 focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 hover:shadow-xl"
          >
            <div className="mb-4 flex items-start justify-between gap-3 text-xs font-semibold uppercase lg:min-h-[2lh] xl:min-h-0">
              <span aria-hidden="true" className="text-secondary">
                {`0${i + 1}`}
              </span>
              <span className="text-right text-primary">{project.category}</span>
            </div>

            <div className="relative aspect-[8/5] overflow-hidden rounded-xl bg-theme-light">
              <Image
                src={project.image}
                alt={project.image_alt}
                fill
                sizes="(max-width: 991px) 560px, 400px"
                className="object-cover mix-blend-multiply transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
              />
            </div>

            <h3 className="mb-2 mt-5 text-xl font-semibold text-primary xl:text-2xl">
              {project.link ? (
                <Link
                  href={project.link}
                  className="outline-none after:absolute after:inset-0"
                >
                  {project.title}
                </Link>
              ) : (
                project.title
              )}
            </h3>
            <p className="text-base text-gray-600">{project.description}</p>

            {project.link && (
              <div aria-hidden="true" className="mt-auto pt-5">
                <span className="flex items-center gap-2 border-t border-gray-200 pt-4 font-semibold text-primary">
                  {project.link_label}
                  <FaArrowRight className="text-sm text-secondary transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            )}

            {/* Gradient line along the bottom on hover */}
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-primary to-secondary opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
          </article>
        ))}
      </div>
    </Section>
  );
};

export default CaseStudies;
