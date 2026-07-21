"use client";

import { motion } from "framer-motion";

const lineContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const lineVariant = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

export const AnimatedLines = ({ lines }) => {
  return (
    <motion.div
      variants={lineContainer}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{
        once: true,
        amount: 0.4,
      }}
      className="max-w-5xl mx-auto"
    >
      {lines.map((line, index) => (
        <motion.div
          key={index}
          variants={lineVariant}
          className="overflow-hidden"
        >
          {line}
        </motion.div>
      ))}
    </motion.div>
  );
};
