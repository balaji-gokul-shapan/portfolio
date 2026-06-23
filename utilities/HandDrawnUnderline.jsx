'use client';
import { motion } from "framer-motion";

const HandDrawnUnderline = ({ children, className = "", delay = 0 }) => {
  return (
    <span className={`relative inline-block ${className}`}>
      <span className="relative z-10">{children}</span>

      <svg
        className="absolute pointer-events-none"
        style={{
          left: "-5%",
          bottom: "-25%",
          width: "110%",
          height: "50%",
        }}
        viewBox="0 0 500 40"
        fill="none"
        preserveAspectRatio="none"
      >
        {/* Main underline stroke */}
        <motion.path
          d="M10 25 C50 48, 120 30, 200 22 C380 8, 380 58, 490 20"
          stroke="#e8b8aa"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{
            duration: 1,
            ease: "easeInOut",
            delay: delay,
          }}
        />
        {/* Second overlapping stroke for hand-drawn feel */}
        <motion.path
          d="M15 28 C80 20, 160 32, 250 24 C340 16, 400 30, 485 22"
          stroke="#e8b8aa"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{
            duration: 0.8,
            ease: "easeInOut",
            delay: delay + 0.6,
          }}
        />
      </svg>
    </span>
  );
};

export default HandDrawnUnderline;
