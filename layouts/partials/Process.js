"use client";

import SectionHeader from "@layouts/components/SectionHeader";
import { FaSearch, FaDraftingCompass, FaCode, FaRocket } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import useMounted from "@lib/hooks/useMounted";
import { Autoplay, Pagination } from "swiper";
import "swiper/css";
import "swiper/css/pagination";

const icons = [FaSearch, FaDraftingCompass, FaCode, FaRocket, FaDraftingCompass];

const Process = ({ process }) => {
  const mounted = useMounted();
  if (!process) return null;

  return (
    <section className="section flex items-center overflow-hidden">
      <div className="container">
        <SectionHeader
          title={process.title}
          description={process.description}
        />

        <div className="relative mt-6 lg:mt-12">
          {/* Mobile/Tablet Slider (hidden on lg and up) */}
          <div className="block lg:hidden">
            <Swiper
              key={mounted ? "loop" : "static"}
              modules={[Pagination, Autoplay]}
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              speed={800}
              loop={mounted}
              spaceBetween={24}
              pagination={{ clickable: true }}
              grabCursor={true}
              breakpoints={{
                320: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
              }}
              className=""
            >
              {process.steps.map((step, i) => {
                const Icon = icons[i] || FaSearch;

                return (
                  <SwiperSlide key={i} className="flex !h-auto">
                    <div className="w-full h-full">
                      <div className="group relative min-h-[220px] h-full rounded-2xl border border-primary/10 bg-white p-6 lg:p-8 shadow-sm transition-all duration-500 lg:hover:-translate-y-2 hover:shadow-sm cursor-pointer overflow-hidden flex flex-col">
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-primary/5 via-transparent to-secondary/10" />

                        <div className="flex items-center mb-6 relative z-10">
                          <div className="h-14 w-14 bg-gradient-to-br from-secondary to-primary text-white rounded-xl shadow-lg flex items-center justify-center">
                            <Icon size={24} />
                          </div>
                        </div>

                        <span className="absolute top-6 right-6 text-sm font-semibold text-primary/40">
                          {`0${i + 1}`}
                        </span>

                        <h4 className="mb-4 text-2xl font-semibold relative z-10">
                          {step.title}
                        </h4>

                        <div className="w-12 h-[2px] bg-primary/70 mb-6 transition-all duration-300 group-hover:w-full" />

                        <p className="text-slate-800 text-lg relative z-10 flex-grow">
                          {step.content}
                        </p>
                      </div>
                    </div>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>

          {/* Desktop Timeline (hidden below lg) */}
          <div className="hidden lg:block">
            <div className="absolute left-1/2 top-0 hidden h-full w-[2px] -translate-x-1/2 bg-primary/20 lg:block" />

            <div className="space-y-8 lg:space-y-4">
              {process.steps.map((step, i) => {
                const Icon = icons[i] || FaSearch;
                const isLeft = i % 2 === 0;

                return (
                  <div key={i} className="animate relative grid lg:grid-cols-2">
                    <div
                      className={`${isLeft ? "lg:pr-16" : "lg:col-start-2 lg:pl-16"
                        }`}
                    >
                      <div className="group relative min-h-[220px] rounded-2xl border border-primary/10 bg-white p-6 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-sm cursor-pointer overflow-hidden">
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-primary/5 via-transparent to-secondary/10" />

                        <span className="absolute top-2 right-3 text-sm font-semibold text-primary/40">
                          {`0${i + 1}`}
                        </span>

                        <h4 className="mb-2 text-2xl lg:text-3xl font-semibold relative z-10">
                          {step.title}
                        </h4>

                        <div className="w-12 h-[2px] bg-primary/70 mb-2 transition-all duration-300 group-hover:w-full" />

                        <p className="text-slate-800 text-lg relative z-10">
                          {step.content}
                        </p>
                      </div>
                    </div>

                    <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-secondary to-primary text-white shadow-xl">
                      <Icon size={22} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
