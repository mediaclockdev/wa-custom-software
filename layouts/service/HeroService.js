"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Breadcrumbs from "@layouts/components/Breadcrumbs";
import { AnimatedText } from "./AnimatedText";

export default function HeroService({
  banner,
  name,
  title: propTitle,
  description: propDescription,
}) {
  const rawTitle = banner?.title || propTitle || "Digital Service";
  const description = banner?.description || propDescription;
  const image = banner?.image;

  const parts = rawTitle?.split(/<\/?br\s*\/?>/i);

  const itemVariants = {
    hidden: { y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  const containerVariants = {
    hidden: {},
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  return (
    <section className="relative py-6 lg:pb-8 overflow-hidden bg-gradient-to-b from-slate-50 to-white border-b border-gray-100">
      <Breadcrumbs customTitle={name} />

      <div className="container relative z-10 mx-auto">
        <div className="grid lg:grid-cols-2 gap-4 lg:gap-8 items-center">
          {/* LEFT: Text (Half width) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center text-center lg:items-start lg:text-left lg:pr-2"
          >
            {/* Super Clean Typography Title */}
            <motion.h1 className="text-[45px] sm:text-5xl md:text-6xl lg:text-[4.5rem] font-bold text-gray-900 tracking-tight leading-[1.05] mb-8">
              {parts?.map((part, i) => {
                if (i === parts.length - 1) {
                  return (
                    <span key={i} className="block mt-1">
                      <AnimatedText
                        text={part}
                        delay={0.2}
                        className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent pb-3 -mb-3"
                      />
                    </span>
                  );
                }
                return (
                  <motion.span
                    key={i}
                    variants={itemVariants}
                    className="block text-gray-900 drop-shadow-sm"
                  >
                    {part}
                  </motion.span>
                );
              })}
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-muted max-w-xl lg:mx-0 mx-auto leading-relaxed"
            >
              {description ||
                "We architect and build robust, scalable, and high-performance digital solutions custom-tailored to accelerate your business growth."}
            </motion.p>
          </motion.div>

          {/* RIGHT: Wide Image Showcase */}
          <motion.div
            initial={{ x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex lg:mt-0 relative w-full justify-center lg:justify-end items-center"
          >
            {image ? (
              <div className="relative w-full aspect-[4/3] lg:aspect-[4/3] xl:aspect-[16/11] group perspective-[1000px] z-10">
                {/* Levitating Image Wrapper */}
                <motion.div
                  animate={{ y: [-8, 8, -8] }}
                  transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative w-full h-full rounded-[2rem] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] bg-slate-100 border border-white/60"
                >
                  <Image
                    src={image}
                    alt={
                      banner?.image_alt ||
                      rawTitle
                        ?.replace(/<[^>]*>/g, " ")
                        .replace(/\s+/g, " ")
                        .trim()
                    }
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                    sizes="(max-width: 991px) 100vw, 50vw"
                    priority
                  />

                  {/* Soft inner vignette overlay */}
                  <div className="absolute inset-0 border border-white/20 rounded-[2rem] pointer-events-none mix-blend-overlay"></div>
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/50 via-black/10 to-transparent pointer-events-none"></div>
                </motion.div>

                {/* Sleek floating pill popping out over the image corner */}
                <motion.div
                  initial={{ scale: 0.8, rotateZ: -5 }}
                  animate={{ scale: 1, rotateZ: -3, y: [-4, 4, -4] }}
                  transition={{
                    scale: { delay: 1, duration: 0.8, type: "spring" },
                    y: {
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 1.5,
                    },
                  }}
                  className="absolute -bottom-5 -left-5 sm:-bottom-6 sm:-left-6 backdrop-blur-2xl bg-white/95 border border-white shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] rounded-xl sm:rounded-2xl p-3 sm:p-4 flex items-center gap-3 z-20"
                >
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-lg sm:text-xl text-primary drop-shadow-sm">
                      ✦
                    </span>
                  </div>
                  <div className="flex flex-col pr-2 sm:pr-3">
                    <span className="text-[9px] sm:text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-0.5">
                      Status
                    </span>
                    <span className="text-xs sm:text-sm font-extrabold text-gray-900 leading-tight">
                      Active Service
                    </span>
                  </div>
                </motion.div>
              </div>
            ) : (
              <div className="relative w-full aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-xl border border-gray-100 bg-slate-50 flex items-center justify-center">
                <div className="text-gray-400 font-medium tracking-wide">
                  No Image Provided
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
