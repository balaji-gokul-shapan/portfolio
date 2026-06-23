"use client";

import { motion } from "framer-motion";
import HandDrawnCircle from "../utilities/HandDrawnCircle";
import PaintUnderline from "../utilities/PaintStroke";
import GithubIcon from "../utilities/icons/GithubIcon";
import Linkedin from "../utilities/icons/linkedin";
import GmailIcon from "../utilities/icons/GmailIcon";
import FileIcon from "../utilities/icons/fileIcon";

export default function Hero() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const iconVariants = {
    hidden: {
      opacity: 0,
      y: -50,
      scale: 0.8,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 15,
      },
    },
  };

  return (
    <motion.div
      className="flex flex-col flex-1 items-center justify-center min-h-screen gap-12"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.h1
        className="font-medium text-white leading-none text-h1 text-center"
        variants={itemVariants}
      >
        Frontend Developer,
        <br />
        <HandDrawnCircle>Web & UI</HandDrawnCircle> Developer
      </motion.h1>

      <motion.div
        className="text-center text-primary flex flex-col gap-2"
        variants={itemVariants}
      >
        <h6 className="!m-0">Experienced in</h6>

        <PaintUnderline>
          <h5 className="!m-0">Websites and Web Applications.</h5>
        </PaintUnderline>
      </motion.div>

      <motion.div
        className="relative w-full  px-4 md:px-8 my-12"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.15,
              delayChildren: 1.5,
            },
          },
        }}
      >
        <svg
          className="absolute top-0 left-0 w-full h-[80px] md:h-[7rem] pointer-events-none"
          viewBox="0 0 1000 200"
          preserveAspectRatio="none"
        >
          <motion.path
            d="
      M50 30
      C180 60, 220 180, 350 180
      S520 120, 620 40
      S820 40, 950 40
    "
            fill="none"
            stroke="#ffffff80"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="12 8"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{
              duration: 2,
              delay: 2,
              ease: "easeInOut",
            }}
          />
        </svg>

        {/* Icons */}
        <div className="relative z-10 flex items-center justify-between">
          <motion.div
            variants={iconVariants}
            className="cursor-pointer -translate-y-2 md:-translate-y-4 bg-slate-400  rounded-full !p-4"
          >
            <GithubIcon
              width="clamp(24px,4vw,40px)"
              height="clamp(24px,4vw,40px)"
            />
          </motion.div>

          <motion.div
            variants={iconVariants}
            className="cursor-pointer translate-y-8 md:translate-y-12 bg-slate-400  rounded-full !p-4"
          >
            <Linkedin
              width="clamp(24px,4vw,40px)"
              height="clamp(24px,4vw,40px)"
            />
          </motion.div>

          <motion.div
            variants={iconVariants}
            className="cursor-pointer translate-y-8 md:translate-y-12 bg-slate-400  rounded-full !p-4"
          >
            <GmailIcon
              width="clamp(24px,4vw,40px)"
              height="clamp(24px,4vw,40px)"
            />
          </motion.div>

          <motion.div
            variants={iconVariants}
            className="cursor-pointer -translate-y-2 md:-translate-y-4 bg-slate-400 rounded-full !p-4"
          >
            <FileIcon
              width="clamp(24px,4vw,40px)"
              height="clamp(24px,4vw,40px)"
            />
          </motion.div>
        </div>

        {/* Connect Me Text */}
        {/* <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          className="absolute -right-2 md:-right-10 top-1/2 -translate-y-1/2 text-white text-xs md:text-sm font-medium"
        >
          Connect Me
        </motion.div> */}
      </motion.div>
    </motion.div>
  );
}
