"use client";

import React from "react";
import { motion } from "framer-motion";
import HandDrawnCircle from "@/app/utilities/HandDrawnCircle";
import HandDrawnUnderline from "@/app/utilities/HandDrawnUnderline";

const Hero = () => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <motion.section
      className="flex flex-col items-center justify-center min-h-screen"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.h1
        variants={itemVariants}
        className="text-center leading-tight text-h1 font-medium !m-0 !sm:px-4 md:!px-2"
      >
        Building modern, scalable web
        {/* <HandDrawnUnderline delay={0.8}>scalable</HandDrawnUnderline> web */}

        <br className="hidden md:block" />
        {" "}experiences through{" "} <br className="block md:hidden" />
        <HandDrawnCircle>clean code</HandDrawnCircle> and
        <br className="hidden md:block" />
        {" "}<HandDrawnUnderline delay={1.2}>thoughtful design.</HandDrawnUnderline>
      </motion.h1>
    </motion.section>
  );
};

export default Hero;
