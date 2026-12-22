"use client";

import Section from "@layouts/components/Section";
import SectionHeader from "@layouts/components/SectionHeader";
import { motion } from "framer-motion";
import { FiMonitor, FiSettings, FiSmartphone } from "react-icons/fi";

const ICONS = {
  smartphone: FiSmartphone,
  monitor: FiMonitor,
  settings: FiSettings,
};

// Three overlapping cards, tilted like a fan from md up and stacked straight on phones.
const CARDS = [
  { color: "border border-gray-200 bg-white text-primary", tilt: "md:-rotate-3" },
  { color: "bg-primary text-white", tilt: "z-10 md:-ml-2" },
  { color: "bg-secondary text-white", tilt: "md:-ml-2 md:rotate-3" },
];

// Shown only when content/_index.md has "features": title, description and a list of
// { icon: smartphone | monitor | settings, title, content, points }.
const Features = ({ features, tone }) => {
  if (!features) return null;

  return (
    <Section tone={tone} className="overflow-hidden">
      <SectionHeader title={features.title} description={features.description} />

      <div className="flex flex-col items-center justify-center gap-4 md:flex-row md:items-stretch md:gap-0 md:px-6 md:py-8">
        {features.list.map((item, i) => {
          const { color, tilt } = CARDS[i % CARDS.length];
          const Icon = ICONS[item.icon];

          return (
            <div
              key={item.title}
              className={`relative w-full max-w-[400px] hover:z-20 md:flex-1 ${tilt}`}
            >
              <motion.div
                whileHover={{ scale: 1.04, y: -8 }}
                transition={{ type: "spring", stiffness: 120, damping: 20 }}
                className={`h-full rounded-2xl p-6 text-left shadow-lg lg:p-8 ${color}`}
              >
                {Icon && <Icon aria-hidden="true" size={36} className="mb-4" />}
                <h3 className="text-2xl font-semibold leading-tight text-current lg:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-lg leading-normal">{item.content}</p>
                {item.points?.length > 0 && (
                  <ul className="mt-4 list-disc space-y-1 pl-5 text-base">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </motion.div>
            </div>
          );
        })}
      </div>
    </Section>
  );
};

export default Features;
