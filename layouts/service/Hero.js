"use client";

import { motion } from "framer-motion";
import ButtonLink from "@layouts/components/ui/ButtonLink";
import { AnimatedText } from "./AnimatedText";
import HeroImage from "./HeroImage";
import { IoIosCall } from "react-icons/io";
import Link from "next/link";

// Alt text fallback: heading without tags or double spaces
const plainTitle = (title = "") =>
  title.replace(/<[^>]*>?/gm, " ").replace(/\s+/g, " ").trim();

// Shared hero for the homepage and About page: same background, layout and photo frame.
// The variant changes the badge, and About keeps its short title on one line.
export default function Hero({ banner, variant = "home" }) {
  const isHome = variant === "home";

  const parts = banner?.title?.split(/<\/?br\s*\/?>/i) || [
    "High-Performance",
    "Web Development",
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 12 },
    },
  };

  /* ── Shared text block ── */
  const textBlock = (
    <motion.div
      className="flex flex-col items-center gap-4 text-center lg:items-start lg:gap-5 lg:text-left"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Pill Badge */}
      <motion.div
        variants={itemVariants}
        className="inline-flex max-w-full items-center gap-2 px-3 py-2 md:px-4 rounded-full bg-white border border-gray-200 shadow-sm"
      >
        <span
          className={`w-2.5 h-2.5 shrink-0 rounded-full animate-[pulse_2s_cubic-bezier(0.4,0,0.6,1)_infinite] ${
            isHome ? "bg-green-500" : "bg-primary"
          }`}
        />
        <span className="text-xs min-[375px]:whitespace-nowrap font-semibold tracking-wide text-gray-700 md:text-sm">
          {isHome ? "Software Development for WA Businesses" : "Our Company"}
        </span>
      </motion.div>

      {/* Title */}
      <motion.h1
        className="max-w-3xl text-[41px] font-bold leading-[1.1] tracking-tight text-gray-900 [text-wrap:balance] md:text-6xl lg:text-[3.1rem] xl:text-[3.75rem] min-[1380px]:text-[4rem]"
      >
        {parts.map((part, i) => {
          const isLast = i === parts.length - 1;
          return (
            <span key={i} className={isHome ? "block" : "inline"}>
              <AnimatedText
                text={part}
                delay={i * 0.15}
                className={
                  isLast
                    ? "bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
                    : ""
                }
              />
              {!isHome && " "}
            </span>
          );
        })}
      </motion.h1>

      {/* Description */}
      {banner?.description && (
        <motion.div
          variants={itemVariants}
          className="max-w-xl space-y-3 text-lg leading-relaxed"
        >
          {banner.description
            .trim()
            .split(/\n\s*\n/)
            .map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
        </motion.div>
      )}

      {banner?.link && (
        <motion.div
          variants={itemVariants}
          className="mt-1 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start"
        >
          <ButtonLink
            className="w-full whitespace-nowrap !px-5 sm:w-auto"
            href={banner.link.href}
            title={banner.link.label}
            icon={IoIosCall}
          />
          {banner.link_secondary && (
            <Link
              href={banner.link_secondary.href}
              className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-full border border-primary/30 bg-white px-5 min-h-11 py-1 text-lg font-medium text-primary transition duration-300 hover:border-primary hover:shadow-md sm:w-auto"
            >
              {banner.link_secondary.label}
            </Link>
          )}
        </motion.div>
      )}
    </motion.div>
  );

  return (
    <section className="relative isolate pb-6 pt-6 lg:pb-8 lg:pt-8">
      {/* Background reaches up behind the header, so both read as one block */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-32 bottom-0 -z-10 overflow-hidden bg-theme-light"
      >
        <div className="absolute inset-0 bg-[linear-gradient(theme(colors.primary/5%)_1px,transparent_1px),linear-gradient(90deg,theme(colors.primary/5%)_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="absolute -left-20 top-1/4 h-[400px] w-[400px] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute -right-20 bottom-0 h-[400px] w-[400px] rounded-full bg-secondary/10 blur-[120px]" />
      </div>

      <div className="container grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
        {textBlock}
        {banner?.image ? (
          <HeroImage
            src={banner.image}
            alt={banner.image_alt || plainTitle(banner.title) || "WA Software Development"}
            labels={banner.image_labels}
          />
        ) : (
          <NoImage />
        )}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   FALLBACK
   ───────────────────────────────────────────── */
function NoImage() {
  return (
    <div className="flex mt-10 lg:mt-0 relative w-full aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-xl border border-gray-100 bg-slate-50 items-center justify-center">
      <div className="text-gray-400 font-medium tracking-wide">
        No Image Provided
      </div>
    </div>
  );
}
