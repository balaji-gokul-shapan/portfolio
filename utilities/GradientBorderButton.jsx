"use client";

import { motion } from "framer-motion";
import clsx from "clsx";

export default function GradientBorderButton({
  children,
  href,
  className = "",
  innerClassName = "",
}) {
  return (
    <motion.a
      href={href}
      className={clsx(
        "relative inline-flex overflow-hidden rounded-lg p-2",
        className
      )}
      whileHover={{ scale: 1.02 }}
    >
      <motion.div
        className="absolute inset-[-100%]"
        style={{
          background:
            "conic-gradient(#4fcf70, #fad648, #a767e5, #12bcfe, #44ce7b, #4fcf70)",
        }}
        animate={{ rotate: 360 }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      <span
        className={clsx(
          "relative z-10 rounded-lg  px-6 py-3 text-lg font-semibold text-white",
          innerClassName
        )}
      >
        {children}
      </span>
    </motion.a>
  );
}