"use client";

import { useId, useState } from "react";
import { motion } from "framer-motion";
import { FaChevronDown } from "react-icons/fa";
import Section from "@layouts/components/Section";
import SectionHeader from "@layouts/components/SectionHeader";

const Faq = ({ faq, tone }) => {
  const [active, setActive] = useState(null);
  const id = useId();
  if (!faq) return null;

  return (
    <Section tone={tone}>
      {/* Title */}

      <SectionHeader
        title={faq.title}
        description={faq.description}
        titleClass="!mt-0"
      />

      <div className="mt-5 lg:mt-10 space-y-4">
        {faq.list.map((item, i) => {
          const isActive = active === i;

          return (
            <div
              key={i}
              className={`relative rounded-2xl border overflow-hidden transition-all duration-300 bg-white
              ${isActive
                  ? "bg-white shadow-none border-primary/40"
                  : "bg-white hover:shadow-sm border-slate-200"
                }`}
            >
              <motion.div
                initial={false}
                animate={{ scaleX: isActive ? 1 : 0 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="h-1 w-full origin-left bg-gradient-to-r from-primary to-secondary"
              />

              {/* Question: a real button, so it works with a keyboard and screen readers */}
              <h3
                className={`text-xl font-semibold transition-colors duration-300 ${isActive ? "text-primary" : "text-slate-800"
                  }`}
              >
                <button
                  type="button"
                  id={`${id}-q${i}`}
                  aria-expanded={isActive}
                  aria-controls={`${id}-a${i}`}
                  onClick={() => setActive(isActive ? null : i)}
                  className="flex w-full items-center justify-between px-4 py-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary lg:px-6 lg:py-5"
                >
                  <span>{item.q}</span>

                  <motion.span
                    animate={{ rotate: isActive ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="ml-1 shrink-0"
                  >
                    <FaChevronDown
                      aria-hidden="true"
                      className={`transition-colors duration-300 ${isActive ? "text-primary" : "text-slate-400"
                        }`}
                    />
                  </motion.span>
                </button>
              </h3>

              {/* Answer: always in the HTML, only collapsed */}
              <motion.div
                id={`${id}-a${i}`}
                role="region"
                aria-labelledby={`${id}-q${i}`}
                aria-hidden={!isActive}
                initial={false}
                animate={{
                  height: isActive ? "auto" : 0,
                  opacity: isActive ? 1 : 0,
                }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <p className="px-4 pb-3 text-slate-600 text-lg lg:px-6 lg:pb-5 lg:leading-relaxed">
                  {item.a}
                </p>
              </motion.div>
            </div>
          );
        })}
      </div>
    </Section>
  );
};

export default Faq;
