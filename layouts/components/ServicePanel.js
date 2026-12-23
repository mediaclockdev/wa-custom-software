"use client";

import Link from "next/link";
import { useState } from "react";
import { FaArrowRight } from "react-icons/fa6";
import Section from "./Section";
import SectionHeader from "./SectionHeader";

// One set of cards for every screen size: stacked on mobile, two by two
// from lg up. Cards grow to fit their text, so nothing is hidden until hover;
// hovering on desktop only moves the highlight. The title link covers the whole card.
// A service without a "link" shows as a plain card.
const ServicePanel = ({ services, tone }) => {
  const [active, setActive] = useState(0);

  return (
    <Section tone={tone} className="text-center">
      <SectionHeader
        title={services.title}
        description={services.description}
      />

      <div className="grid gap-4 lg:grid-cols-2">
        {services.list.map((service, index) => {
          const isActive = active === index;

          return (
            <div
              key={index}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2"
            >
              {/* Highlight (desktop) */}
              <div
                className={`absolute inset-0 hidden bg-gradient-to-br from-primary to-secondary transition-opacity duration-500 lg:block ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
              />

              {/* Content */}
              <div className="relative flex h-full flex-col p-6 xl:p-8">
                <h3
                  className={`mb-3 break-words text-2xl font-semibold text-primary transition-colors duration-500 lg:mb-6 xl:text-3xl ${
                    isActive ? "lg:text-white" : ""
                  }`}
                >
                  {service.link ? (
                    <Link
                      href={service.link}
                      className="outline-none after:absolute after:inset-0"
                    >
                      {service.title}
                    </Link>
                  ) : (
                    service.title
                  )}
                </h3>

                <p
                  className={`mb-4 text-lg text-gray-600 transition-colors duration-500 lg:mb-6 ${
                    isActive ? "lg:text-white/90" : ""
                  }`}
                >
                  {service.description}
                </p>

                <ul className="space-y-2">
                  {service.items.map((itemText, i) => (
                    <li
                      key={i}
                      className={`flex items-start gap-2 text-left text-gray-700 transition-colors duration-500 lg:text-lg ${
                        isActive ? "lg:text-white" : ""
                      }`}
                    >
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-secondary lg:mt-2.5 lg:bg-current" />
                      <span>{itemText}</span>
                    </li>
                  ))}
                </ul>

                {service.link && (
                  <span
                    aria-hidden="true"
                    className={`mt-auto flex items-center justify-center gap-2 pt-6 font-semibold text-primary transition-colors duration-500 ${
                      isActive ? "lg:text-white" : ""
                    }`}
                  >
                    Learn more
                    <FaArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
};

export default ServicePanel;
