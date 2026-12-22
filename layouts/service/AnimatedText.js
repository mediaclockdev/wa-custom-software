"use client";
import { motion } from "framer-motion";

// Slides a heading line in as one piece. Keep the text whole (never one span per
// letter) so screen readers and crawlers get normal words. Pass gradient text
// classes through className: on a parent, bg-clip-text would miss wrapped lines.
export const AnimatedText = ({ text = "", delay = 0, className = "" }) => (
  <motion.span
    initial={{ y: 20 }}
    animate={{ y: 0 }}
    transition={{ duration: 0.5, delay, ease: "easeOut" }}
    className={`inline-block ${className}`}
  >
    {`${text.trim()} `}
  </motion.span>
);
