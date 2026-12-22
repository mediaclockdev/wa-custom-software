"use client";

import { markdownify } from "@lib/utils/textConverter";

const SectionHeader = ({
  title,
  description,
  align = "center", // center | left
  className = "",
  titleClass = "",
  animate = true, // slide in on scroll
}) => {
  const alignment = align === "left" ? "text-left" : "text-center mx-auto";

  return (
    <div className={`${animate ? "animate" : ""} mb-10 max-w-3xl ${alignment} ${className}`}>

      {/* TITLE */}
      {title &&
        markdownify(
          title,
          "h2",
          `${titleClass} text-[2rem] md:text-[2.5rem] lg:text-5xl leading-[1.1] tracking-tight [text-wrap:balance] bg-gradient-to-r from-primary via-primary/90 to-secondary bg-clip-text text-transparent pb-2 ${!description && "section-title"}`,
        )}

      {/* DESCRIPTION */}
      {description &&
        markdownify(
          description,
          "p",
          "mt-1 text-base lg:text-lg text-gray-600 section-title",
        )}
    </div>
  );
};

export default SectionHeader;
