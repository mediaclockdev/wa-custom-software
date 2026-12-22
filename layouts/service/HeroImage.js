"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { FiCode, FiSmartphone } from "react-icons/fi";

const SPRING = { stiffness: 120, damping: 18 };
const TILT = 5; // degrees at the edges

// Small floating card. depth lifts it off the photo so it shifts more when tilting.
// Each layer has its own transform: depth, pop-in, float. All CSS, so it needs no JavaScript.
const FloatingCard = ({ className, depth, delay, children }) => (
  <div
    style={{ transform: `translateZ(${depth}px)` }}
    className={`absolute z-10 ${className}`}
  >
    <div
      style={{ animationDelay: `${delay}s` }}
      className="animate-pop-in motion-reduce:animate-none"
    >
      <div
        style={{ animationDelay: `${-delay * 3}s` }}
        className="animate-float rounded-xl border border-white/60 bg-white/95 shadow-[0_12px_30px_-8px_rgba(20,28,64,0.45)] motion-reduce:animate-none lg:rounded-2xl"
      >
        {children}
      </div>
    </div>
  </div>
);

const Label = ({ icon: Icon, color, children }) => (
  <span className="flex items-center gap-2 whitespace-nowrap p-1.5 pr-3 text-xs font-semibold text-gray-900 lg:gap-2.5 lg:p-2 lg:pr-4 lg:text-sm">
    <span
      className={`flex h-7 w-7 items-center justify-center rounded-lg text-white lg:h-9 lg:w-9 lg:rounded-xl ${color}`}
    >
      <Icon size={17} />
    </span>
    {children}
  </span>
);

// Lines of a code window that write themselves, one after another.
const CODE_LINES = [
  "w-3/5 bg-secondary",
  "ml-3 w-4/5 bg-white/70",
  "ml-3 w-1/2 bg-sky-300",
  "ml-6 w-3/5 bg-white/70",
  "w-1/3 bg-secondary",
];

// Hero photo (homepage and About): moving brand border, slow zoom, tilt towards the mouse and floating
// cards. Everything over the photo is decoration, so it is hidden from screen readers.
// Floating cards show only when the page has banner.image_labels in its content file.
const HeroImage = ({ src, alt, labels = [] }) => {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0); // mouse position over the photo, -0.5 to 0.5
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [TILT, -TILT]), SPRING);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-TILT, TILT]), SPRING);

  const onPointerMove = (e) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - box.left) / box.width - 0.5);
    y.set((e.clientY - box.top) / box.height - 0.5);
  };
  const onPointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    // The still outer box reads the mouse, so the tilt can't move the photo out from under it
    <div
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative w-full [perspective:1100px]"
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative aspect-[4/3] w-full"
      >
        <div className="absolute inset-0 overflow-hidden rounded-2xl bg-white p-[3px] shadow-[0_24px_60px_-16px_rgba(36,50,106,0.4)] lg:rounded-3xl lg:p-1">
          <div
            aria-hidden="true"
            className="absolute -inset-1/2 animate-[spin_9s_linear_infinite] bg-[conic-gradient(theme(colors.primary),theme(colors.secondary),#fff,theme(colors.primary),theme(colors.secondary),#fff,theme(colors.primary))] motion-reduce:animate-none"
          />
          <div className="relative h-full w-full overflow-hidden rounded-[13px] border-[3px] border-white bg-white lg:rounded-[20px] lg:border-[5px]">
            <Image
              src={src}
              alt={alt}
              fill
              className="animate-slow-zoom object-cover motion-reduce:animate-none"
              sizes="(max-width: 991px) 100vw, 660px"
              priority
            />
          </div>
        </div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 [transform-style:preserve-3d]">
          {labels[0] && (
            <FloatingCard className="-top-3 left-4 lg:-top-5 lg:left-8" depth={45} delay={0.5}>
              <Label icon={FiSmartphone} color="bg-secondary">{labels[0]}</Label>
            </FloatingCard>
          )}
          {labels[1] && (
            <FloatingCard className="-bottom-3 right-4 lg:-bottom-5 lg:right-8" depth={60} delay={0.7}>
              <Label icon={FiCode} color="bg-primary">{labels[1]}</Label>
            </FloatingCard>
          )}
      
        </div>
      </motion.div>
    </div>
  );
};

export default HeroImage;
