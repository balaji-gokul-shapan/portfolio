"use client";

import { motion } from "framer-motion";
import HandDrawnCircle from "../utilities/HandDrawnCircle";
import PaintUnderline from "../utilities/PaintStroke";
import GithubIcon from "../utilities/icons/GithubIcon";
import Linkedin from "../utilities/icons/linkedin";
import GmailIcon from "../utilities/icons/GmailIcon";
import FileIcon from "../utilities/icons/fileIcon";

const GITHUB_URL = "https://github.com/balaji-gokul-shapan";
const LINKEDIN_URL = "https://linkedin.com/balajimk99";
const EMAIL_URL = "mailto:balajigokul.shapan@gmail.com";
const CV_FILE_URL = "/Balaji_MK_Resume.docx";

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
        className="text-center text-white text-primary flex flex-col gap-2"
        variants={itemVariants}
      >
        <h6 className="!m-0">Experienced in</h6>

        <PaintUnderline>
          <h5 className="!m-0">Websites and Web Applications.</h5>
        </PaintUnderline>

        {/* <motion.a
          href={CV_FILE_URL}
          download="Balaji_MK_CV.pdf"
          className="mx-auto !mt-4 w-fit rounded-full bg-[var(--color-violet)] text-[var(--color-blue)] !px-6 !py-3 text-sm font-medium"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.96 }}
        >
          Download CV
        </motion.a> */}
      </motion.div>

      <motion.div
        className="relative w-full px-4 md:px-8 my-12"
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

        <div className="relative z-10 flex items-center justify-center gap-5 sm:gap-8 md:justify-between">
          <motion.a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open GitHub profile"
            variants={iconVariants}
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[var(--color-foreground)] cursor-pointer md:h-20 md:w-20 md:-translate-y-4"
          >
            <GithubIcon
              width="clamp(24px,4vw,40px)"
              height="clamp(24px,4vw,40px)"
            />
          </motion.a>

          <motion.a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open LinkedIn profile"
            variants={iconVariants}
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[var(--color-sky)] cursor-pointer md:h-20 md:w-20 md:translate-y-12"
          >
            <Linkedin
              width="clamp(24px,4vw,40px)"
              height="clamp(24px,4vw,40px)"
            />
          </motion.a>

          <motion.a
            href={EMAIL_URL}
            aria-label="Send email"
            variants={iconVariants}
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[var(--color-green)] cursor-pointer md:h-20 md:w-20 md:translate-y-12"
          >
            <GmailIcon
              width="clamp(24px,4vw,40px)"
              height="clamp(24px,4vw,40px)"
            />
          </motion.a>

          <motion.a
            href={CV_FILE_URL}
            download="Balaji_MK_CV.pdf"
            aria-label="Download CV"
            variants={iconVariants}
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[var(--color-violet)] cursor-pointer md:h-20 md:w-20 md:-translate-y-4"
          >
            <FileIcon
              width="clamp(24px,4vw,40px)"
              height="clamp(24px,4vw,40px)"
            />
          </motion.a>
        </div>
      </motion.div>
    </motion.div>
  );
}
