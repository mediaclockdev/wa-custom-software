"use client";

import { useInView, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import { A11y, Autoplay } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import Section from "./Section";
import SectionHeader from "./SectionHeader";

const arrowClass =
  "flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white disabled:pointer-events-none disabled:opacity-40";

// Services slider: 3 cards across on desktop, 2 on tablet, 1 on phones. It moves on
// by itself every 4 seconds ("delay" below), and waits while it is off screen, while the
// mouse or keyboard is on a card, and for visitors who ask for less motion. The title link
// covers the whole card; a service without a "link" is a plain card. The md:/lg: widths
// match "breakpoints" below, so the cards are the right size before the slider starts.
const ServicePanel = ({ services, tone }) => {
  const [swiper, setSwiper] = useState(null);
  const [position, setPosition] = useState({ index: 0, count: 0 });
  const { index, count } = position;

  const [held, setHeld] = useState(false);
  const root = useRef(null);
  const inView = useInView(root, { amount: 0.3 });
  const reduceMotion = useReducedMotion();
  const playing = inView && !held && !reduceMotion;

  useEffect(() => {
    if (!swiper || swiper.destroyed) return;
    if (playing) swiper.autoplay.start();
    else swiper.autoplay.stop();
  }, [swiper, playing]);

  const sync = (s) => setPosition({ index: s.snapIndex, count: s.snapGrid.length });

  return (
    <Section tone={tone}>
      <SectionHeader title={services.title} description={services.description} />

      <div
        ref={root}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
        onPointerLeave={() => setHeld(false)}
        onFocus={(e) => e.target.matches(":focus-visible") && setHeld(true)}
        onBlur={() => setHeld(false)}
      >
        <Swiper
          modules={[A11y, Autoplay]}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          onSwiper={(s) => {
            setSwiper(s);
            sync(s);
          }}
          onSnapIndexChange={sync}
          onSnapGridLengthChange={sync}
          spaceBetween={16}
          breakpoints={{ 768: { slidesPerView: 2 }, 992: { slidesPerView: 3 } }}
          roundLengths
          watchSlidesProgress
        >
          {services.list.map((service) => (
            <SwiperSlide
              key={service.title}
              className="mr-[16px] !h-auto md:w-[calc((100%-16px)/2)] lg:w-[calc((100%-32px)/3)]"
            >
              <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-colors focus-within:border-primary hover:border-primary/40">
                <div className="relative aspect-[16/10] bg-theme-light">
                  <Image
                    src={service.image}
                    alt={service.image_alt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 991px) 50vw, 450px"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5 xl:p-6">
                  <h3 className="mb-2 text-xl font-semibold leading-tight text-primary xl:text-2xl">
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
                  <p className="mb-4 text-base text-gray-600">{service.description}</p>

                  <ul className="space-y-1">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-base text-gray-700">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  {service.link && (
                    <span
                      aria-hidden="true"
                      className="mt-auto flex items-center gap-2 pt-5 font-semibold text-primary"
                    >
                      Learn more
                      <FaArrowRight className="text-sm text-secondary transition-transform group-hover:translate-x-1" />
                    </span>
                  )}
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Arrows and dots, hidden when every card already fits */}
      {count > 1 && (
        <div className="mt-4 flex items-center justify-center gap-3">
          <button
            type="button"
            aria-label="Previous services"
            disabled={index === 0}
            onClick={() => swiper.slidePrev()}
            className={arrowClass}
          >
            <FaArrowLeft size={16} />
          </button>

          <div className="flex">
            {Array.from({ length: count }, (_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                onClick={() => swiper.slideTo(i)}
                className="flex h-10 w-7 items-center justify-center"
              >
                <span
                  className={`h-2.5 w-2.5 rounded-full transition-colors ${
                    i === index ? "bg-primary" : "bg-gray-300"
                  }`}
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            aria-label="Next services"
            disabled={index === count - 1}
            onClick={() => swiper.slideNext()}
            className={arrowClass}
          >
            <FaArrowRight size={16} />
          </button>
        </div>
      )}
    </Section>
  );
};

export default ServicePanel;
