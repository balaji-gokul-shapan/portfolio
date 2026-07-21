"use client";

import { motion } from "framer-motion";
import clsx from "clsx";

const circles = [
  { x: 0, y: -40, color: "var(--color-cream)" },
  { x: 92, y: 8, color: "var(--color-sky)" },

  { x: -12, y: -12, color: "var(--color-blue)" },
  { x: 80, y: -12, color: "var(--color-blue)" },

  { x: 12, y: -4, color: "var(--color-violet)" },
  { x: 56, y: 16, color: "var(--color-violet)" },

  { x: 8, y: 28, color: "var(--color-green)" },
  { x: 28, y: -4, color: "var(--color-green)" },

  { x: 20, y: -12, color: "var(--color-cream)" },
  { x: 64, y: 16, color: "var(--color-cream)" },

  { x: 4, y: 4, color: "var(--color-sky)" },
  { x: 52, y: 4, color: "var(--color-sky)" },
];

export default function FancyButton({ children, href, className }) {
  return (
    <motion.a
      href={href}
      whileHover="hover"
      initial="rest"
      className={clsx(
        "relative inline-flex overflow-hidden rounded-3xl p-4",
        className,
      )}
    >
      <div className="absolute inset-0 rounded-3xl bg-[radial-gradient(circle,#ffd215,#fff172_80%)] shadow-[0_0_14px_rgba(255,223,87,.5)]" />

      <div className="relative overflow-hidden rounded-3xl px-8 !p-4">
        {circles.map((circle, i) => (
          <motion.div
            key={i}
            className="absolute h-10 w-10 rounded-full"
            style={{
              background: circle.color,
              filter: "blur(12px)",
            }}
            animate={{
              x: [
                circle.x,
                circle.x + (Math.random() * 40 - 20),
                circle.x + (Math.random() * 60 - 30),
                circle.x,
              ],
              y: [
                circle.y,
                circle.y + (Math.random() * 40 - 20),
                circle.y + (Math.random() * 60 - 30),
                circle.y,
              ],
            }}
            transition={{
              duration: 6 + i * 0.3,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
          />
        ))}

        <span className="relative z-10 font-semibold text-[var(--color-blue)] ">
          {children}
        </span>
      </div>
    </motion.a>
  );
}
