"use client";

import { motion } from "framer-motion";
import { FaBuilding, FaChartLine, FaLocationDot, FaStore } from "react-icons/fa6";
import { IoIosCall } from "react-icons/io";
import ButtonLink from "@layouts/components/ui/ButtonLink";
import Section from "./Section";
import SectionHeader from "./SectionHeader";

// One icon per card, in the same order as clients.list in content/about.md
const icons = [FaStore, FaChartLine, FaBuilding, FaLocationDot];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

// Cards only slide, they never start hidden, so the text always shows
const card = {
  hidden: { y: 30 },
  visible: { y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

// Who we work with: four cards in a row on desktop, two by two on tablets, stacked on phones
export default function ClientsSection({ clients, tone }) {
  return (
    <Section tone={tone}>
      <SectionHeader title={clients.title} description={clients.description} />

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {clients.list.map((item, index) => {
          const Icon = icons[index % icons.length];

          return (
            <motion.div
              key={item.title}
              variants={card}
              className="group rounded-2xl border border-gray-200 bg-white p-6 transition-[border-color,box-shadow] duration-300 hover:border-primary/30 hover:shadow-lg"
            >
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                <Icon aria-hidden="true" size={22} />
              </span>
              <h3 className="text-xl font-semibold text-primary">{item.title}</h3>
              <p className="mt-2 text-base text-gray-600">{item.content}</p>
            </motion.div>
          );
        })}
      </motion.div>

      <div className="mt-6 text-center">
        <ButtonLink href={clients.href} title="Contact Us" icon={IoIosCall} />
      </div>
    </Section>
  );
}
