'use client';

import { motion } from 'framer-motion';

const PaintUnderline = ({ children, className = "" }) => {
  return (
    <span className={`relative inline-block ${className}`}>
      <span className="relative z-10">{children}</span>

     <motion.span
  className="absolute left-0 right-0 -bottom-[0.48em] h-[0.55em] z-0"
  initial={{ scaleX: 0 }}
  animate={{ scaleX: 1 }}
  transition={{
    duration: 0.9,
    delay: 1.2,
    ease: [0.22, 1, 0.36, 1],
  }}
  style={{
    transformOrigin: "left center",
  }}
>
  <svg
    className="w-full h-full"
    viewBox="0 0 1000 120"
    preserveAspectRatio="none"
  >
    {/* Main Stroke */}
    <path
      d="
      M15 55
      C45 25, 85 45, 140 30
      C210 10, 280 55, 360 25
      C440 0, 520 45, 620 20
      C720 0, 800 40, 900 15
      C950 5, 980 15, 995 25

      L995 95

      C950 110, 880 90, 800 105
      C700 120, 620 80, 520 105
      C420 125, 340 90, 240 110
      C140 130, 60 95, 15 85
      Z
    "
      fill="#e8b8aa"
      opacity="0.85"
    />

    {/* Dry Brush Texture */}
    <path
      d="
      M80 48
      C140 38, 200 52, 260 40
      C340 25, 420 48, 520 32
      C620 18, 720 42, 860 28
    "
      fill="none"
      stroke="#f4d2c7"
      strokeWidth="8"
      strokeLinecap="round"
      opacity="0.45"
    />

    {/* Brush Tail */}
    <path
      d="
      M5 60
      C15 45, 25 40, 40 48
      C30 58, 25 70, 10 75
    "
      fill="#e8b8aa"
      opacity="0.7"
    />
  </svg>
</motion.span>
    </span>
  );
};

export default PaintUnderline;