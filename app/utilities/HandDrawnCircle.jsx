'use client';
import { motion } from "framer-motion";

const HandDrawnCircle = ({ children, className = "" }) => {
  return (
    <span className={`relative inline-block ${className}`}>
      <span className="relative z-10">{children}</span>

      <svg
        className="absolute pointer-events-none"
        style={{
          left: "-12%",
          top: "-35%",
          width: "130%",
          height: "180%",
        }}
        viewBox="0 0 600 250"
        fill="none"
        preserveAspectRatio="none"
      >
        <motion.path
          d="
            M145 42
            C65 55, 20 105, 30 145
            C45 215, 200 235, 325 220
            C465 205, 575 155, 565 95
            C555 40, 405 10, 255 22
            C205 25, 170 32, 145 42
          "
          stroke="#e8b8aa"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{
            duration: 1.5,
            ease: "easeInOut",
          }}
        />

        <motion.path
          d="M115 48 C140 40, 180 35, 225 36"
          stroke="#e8b8aa"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{
            duration: 0.4,
            delay: 1.3,
          }}
        />

        <motion.path
          d="M85 48 C110 40, 180 35, 225 36"
          stroke="#e8b8aa"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{
            duration: 0.4,
            delay: 1.5,
          }}
        />
      </svg>
    </span>
  );
};

export default HandDrawnCircle;