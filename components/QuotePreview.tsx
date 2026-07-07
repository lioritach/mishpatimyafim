"use client";

import { motion } from "framer-motion";

export default function QuotePreview() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.6,
      }}
      className="
        w-full
        max-w-md
        rounded-3xl
        bg-white/70
        backdrop-blur-xl
        shadow-xl
        p-8
        text-center
        border
        border-white
      "
    >
      <div className="text-5xl mb-6">
        ✨
      </div>

      <p className="
        text-2xl
        leading-relaxed
        font-medium
      ">
        לפעמים הרגעים הקשים ביותר
        הם אלו שמגלים לנו
        כמה אנחנו חזקים.
      </p>

      <div className="
        mt-8
        text-xs
        text-neutral-400
      ">
        📷 mishpatimyafim
      </div>

    </motion.div>
  );
}