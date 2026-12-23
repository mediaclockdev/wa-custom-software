"use client";

import ButtonLink from "@layouts/components/ui/ButtonLink";
import { FaAngleRight } from "react-icons/fa6";
import { usePathname } from "next/navigation";
import Section from "@layouts/components/Section";
import SectionHeader from "@layouts/components/SectionHeader";

// Facts only: no figures (years, projects, clients) unless they can be backed up.
const highlights = [
  { title: "Perth Based", text: "A local team supporting businesses across Perth and Western Australia." },
  { title: "Custom Built", text: "Technology solutions designed around your business requirements." },
  { title: "Clear Process", text: "A structured approach from initial planning through to delivery." },
  { title: "Ongoing Support", text: "Continued assistance to help keep your solution running effectively." },
];

function highlightFounder(text) {
  const founderName = "Kiran Kumar Patel";

  return text.split(founderName).map((part, index, array) =>
    index < array.length - 1 ? (
      <span key={index}>
        {part}
        <span className="text-primary font-semibold">{founderName}</span>
      </span>
    ) : (
      part
    ),
  );
}

export default function AboutSection({ about, tone }) {
  const pathname = usePathname();

  return (
    <Section tone={tone} className="text-center">
      <div className="grid md:grid-cols-2 gap-4 lg:gap-16 items-center relative z-10">
        {/* LEFT SIDE */}
        <div>

          <SectionHeader
            title={about.title}
          />

          <div className="animate space-y-3 text-lg lg:mt-4">
            {about.description
              .trim()
              .split(/\n\s*\n/)
              .map((paragraph) => (
                <p key={paragraph}>{highlightFounder(paragraph)}</p>
              ))}
          </div>

          {pathname !== "/about" && (
            <div className="animate mt-6">
              <ButtonLink
                href="/about"
                title="Learn More"
                icon={FaAngleRight}
                size={20}
              />
            </div>
          )}
        </div>

        {/* RIGHT SIDE - Floating Card */}
        <div className="relative">
          <div className="animate bg-white border border-gray-100 p-6 px-3 lg:p-10 rounded-3xl shadow-md">
            <div className="grid grid-cols-2 gap-x-4 gap-y-6 lg:gap-10">
              {highlights.map((item) => (
                <div key={item.title}>
                  <h3 className="text-2xl lg:text-3xl font-bold text-primary">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-base mt-1">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
