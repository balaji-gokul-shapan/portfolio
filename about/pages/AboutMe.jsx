"use client";

import { motion } from "framer-motion";
import React from "react";
import { AnimatedLines } from "./AnimatedLines";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 50,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
    },
  },
};

const AboutMe = () => {
  return (
    <div className="flex flex-col items-center container-responsive-xl h-full !my-8">
      <div className="grid grid-cols-1 md:grid-cols-[20%_80%] gap-8 items-center">
        <motion.div
          initial={{ rotate: 90, opacity: 0 }}
          whileInView={{ rotate: 25, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-24 h-24 md:w-36 md:h-36 rounded-full aspect-square flex items-center justify-center bg-[var(--color-green)] text-[var(--color-foreground-secondary)]"
        >
          <span className="text-xs md:text-sm font-medium">Who Am I</span>
        </motion.div>

        <motion.div
          className="max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.h4
            variants={itemVariants}
            className="text-2xl md:text-4xl font-medium leading-tight"
          >
            I’m a Frontend Developer with a passion for creating visually
            appealing and highly interactive web applications. Combining strong
            UI design principles with modern frontend technologies.
          </motion.h4>
        </motion.div>
      </div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-8 !my-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {/* <motion.div
          variants={itemVariants}
          className="text-base md:text-lg text-[var(--color-foreground-secondary)] leading-relaxed"
        > */}
        {/* <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          BCA graduate from the University of Madras with a keen interest in web
          design and user interface development. Through specialized
          certification courses and practical experience, I have developed
          expertise in frontend technologies and creating engaging digital
          experiences.
        </motion.div> */}

        <AnimatedLines
          lines={[
            "BCA graduate from the University of Madras with a keen interest in ",
            "web design and user interface development. Through specialized",
            " certification courses and practical experience, I have developed",
            " expertise in frontend technologies and creating engaging digital experiences.",
          ]}
        />
        <AnimatedLines
          lines={[
            "Started my career as a Software Engineer in Asset Management Systems",
            "and later specialized in Frontend Development with React and Next.js.",
            "I have contributed to scalable web applications across healthcare,",
            "education, and CRM domains, creating modern, responsive,",
            "and user-friendly digital experiences.",
          ]}
        />

        {/* <motion.div
          variants={itemVariants}
          className="text-base md:text-lg text-[var(--color-foreground-secondary)] leading-relaxed"
        > */}
        {/* <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          Started my career as a Software Engineer in Asset Management Systems
          and later specialized in Frontend Development with React and Next.js.
          I have contributed to scalable web applications across healthcare,
          education, and CRM domains, creating modern, responsive, and
          user-friendly digital experiences.
        </motion.div> */}
      </motion.div>
    </div>
  );
};

export default AboutMe;
