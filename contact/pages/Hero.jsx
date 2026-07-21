"use client";

import FloatingInput from "@/app/utilities/FloatingInput";
import HandDrawnCircle from "@/app/utilities/HandDrawnCircle";
import FileIcon from "@/app/utilities/icons/fileIcon";
import GithubIcon from "@/app/utilities/icons/GithubIcon";
import GmailIcon from "@/app/utilities/icons/GmailIcon";
import Linkedin from "@/app/utilities/icons/linkedin";
import { SpinningText } from "@/components/ui/spinning-text";
import { motion } from "framer-motion";
import { MousePointerClick } from "lucide-react";
import React from "react";
const CONTACT_EMAIL = "balajigokul.shapan@gmail.com";

const Hero = () => {
  const GITHUB_URL = "https://github.com/balaji-gokul-shapan";
  const LINKEDIN_URL = "https://linkedin.com/balajimk99";
  const EMAIL_URL = "mailto:balajigokul.shapan@gmail.com";
  const CV_FILE_URL = "Balaji_MK_Resume.docx";

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const name = formData.get("name")?.toString().trim() ?? "";
    const email = formData.get("email")?.toString().trim() ?? "";
    const phone = formData.get("phone")?.toString().trim() ?? "";
    const message = formData.get("message")?.toString().trim() ?? "";

    const subject = `Portfolio contact from ${name || "website visitor"}`;

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      "",
      "Message:",
      message,
    ].join("\n");

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        staggerChildren: 0.18,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  const iconVariants = {
    hidden: {
      opacity: 0,
      y: -40,
      scale: 0.7,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 260,
        damping: 15,
      },
    },
  };

  const repeatText = (text, count = 4) => {
    return Array.from({ length: count }, () => text).join(" - ");
  };

  const socialLinks = [
    {
      href: GITHUB_URL,
      title: "GitHub",
      label: "Open GitHub profile",
      bg: "bg-[var(--color-foreground)] md:-translate-x-4",
      count: 4,
      icon: <GithubIcon width="28" height="28" />,
    },
    {
      href: LINKEDIN_URL,
      title: "LinkedIn",
      label: "Open LinkedIn profile",
      bg: "bg-[var(--color-sky)] md:translate-x-32",
      count: 4,
      icon: <Linkedin width="28" height="28" />,
    },
    {
      href: EMAIL_URL,
      title: "Email",
      label: "Send email",
      bg: "bg-[var(--color-green)] md:-translate-x-4",
      count: 4,
      icon: <GmailIcon width="28" height="28" />,
    },
    {
      href: CV_FILE_URL,
      title: "Resume",
      label: "Download CV",
      bg: "bg-[var(--color-violet)] md:translate-x-32",
      download: "Balaji_MK_CV.pdf",
      count: 4,
      icon: <FileIcon width="28" height="28" />,
    },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col items-center w-full container-responsive-xl !py-8"
    >
      <motion.div
        variants={itemVariants}
        className="flex flex-col items-left w-full !py-6"
      >
        <h1 className="text-[var(--text-h1)] text-left font-medium">Contact</h1>

        <h6>
          Have a project in mind or looking for a frontend developer? Fill out
          the form below, and let&apos;s start a conversation.
        </h6>
    </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 w-full">
        <motion.div
          variants={itemVariants}
          className="flex flex-col gap-8 w-full rounded-xl"
        >
          <form
            onSubmit={handleSubmit}
            className="space-y-4 flex flex-col gap-4 !my-8"
          >
            <FloatingInput id="name" name="name" label="Full Name" required />

            <FloatingInput
              id="email"
              name="email"
              label="Email Address"
              type="email"
              placeholder="Hello"
              required
            />

            <FloatingInput
              id="phone"
              name="phone"
              label="Phone Number"
              type="tel"
              maxLength="10"
              required
            />

            <FloatingInput
              isTextArea
              id="message"
              name="message"
              label="Message"
              rows="4"
              required
            />

            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-fit flex items-center gap-2 rounded-full bg-[var(--color-blue)] text-white !px-8 !py-3 font-medium transition-opacity hover:opacity-85"
            >
              <MousePointerClick />
              Send Message
            </motion.button>
          </form>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex flex-col items-center !my-8"
        >
          <h4 className="font-medium">Connect Across {" "}
            <HandDrawnCircle>Platforms</HandDrawnCircle>
             </h4>

          <motion.div
            variants={containerVariants}
            className="relative z-10 flex min-h-28 w-full flex-row items-center justify-center gap-3 sm:gap-5 md:min-h-[34rem] md:w-80 md:flex-col md:justify-between"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 320 120"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-x-10 top-1/2 h-24 -translate-y-1/2 md:hidden"
            >
              <path
                d="M8 48 C52 4, 70 4, 104 60 S170 116, 208 60 S268 6, 312 48"
                fill="none"
                stroke="#fff"
                strokeDasharray="7 8"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="3"
                opacity="0.55"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            <svg
              aria-hidden="true"
              viewBox="0 0 140 420"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-y-12 left-1/2 hidden w-56 -translate-x-1/2 text-[var(--color-blue)] md:block"
            >
              <path
                d="M34 8 C118 54, 118 96, 116 142 S24 232, 24 278 S82 374, 116 412"
                fill="none"
                stroke="#fff"
                strokeDasharray="8 10"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="3"
                opacity="0.55"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            {socialLinks.map((item) => {
              return (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    item.href.startsWith("http") ?
                      "noopener noreferrer"
                    : undefined
                  }
                  download={item.download}
                  aria-label={item.label}
                  variants={iconVariants}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`group relative z-10 flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full sm:h-24 sm:w-24 ${item.bg}`}
                >
                  <SpinningText
                    duration={6}
                    radius={5.5}
                    className="absolute inset-0 rounded-full aspect-square text-[10px] font-semibold text-[var(--color-blue)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  >
                    {repeatText(item.title, item.count)}
                  </SpinningText>

                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white sm:h-14 sm:w-14">
                    {item.icon}
                  </div>
                </motion.a>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Hero;










