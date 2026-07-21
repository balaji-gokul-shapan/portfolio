"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MoveRight, Plus } from "lucide-react";
import TransitionLink from "../components/TransitionLink";

const MotionTransitionLink = motion.create(TransitionLink);

const ShowCase = () => {
  const [activeId, setActiveId] = useState(null);
  const containerVariants = {
    hidden: {
      opacity: 0,
      x: 50,
    },
    show: {
      opacity: 1,
      x: 0,
      transition: {
        staggerChildren: 0.15,
        duration: 0.6,
      },
    },
  };
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 50,
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };
  const showCaseData = [
    {
      id: 1,
      title: "Web Development",
      description:
        "Frontend Developer with 3+ years of experience creating responsive and interactive web applications. Specialized in React, JavaScript, and modern UI technologies, delivering solutions for Healthcare, CRM, and School Management platforms.",
      className: "bg-[var(--color-green)]",
    },
    {
      id: 2,
      title: "Web Design",
      description:
        "Built modern, high-quality web interfaces for projects spanning Real Estate, AI Products and other industries, combining thoughtful design, responsive development, and sophisticated animations to deliver exceptional user experiences and strong visual impact.",
      className: "bg-[var(--color-cream)]",
    },
    {
      id: 3,
      title: "UI/UX Design",
      description:
        "UI/UX Designer with a passion for creating visually appealing and user-friendly web experiences. Skilled in Figma, with a strong understanding of design principles and user-centered design methodologies.",
      className: "bg-[var(--color-sky)]",
    },
  ];

  const toggleItem = (id) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <section className="flex flex-col items-center gap-8 container-responsive-xl py-12 px-4 md:px-8 !h-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full items-center !my-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-start gap-4"
        >
          {" "}
          <motion.div
            initial={{ rotate: 90, opacity: 0 }}
            whileInView={{ rotate: -35, opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
            className="!p-4 md:!p-6 rounded-full aspect-square flex items-center justify-center bg-[var(--color-green)] text-[var(--color-foreground-secondary)]"
          >
            <small className="font-sm md:font-normal">What I Do</small>
          </motion.div>
          <div className="flex flex-col items-center">
            <h3>
              I develop innovative digital solutions that meet real needs.
            </h3>
          </div>
          <p>
            Combining frontend expertise with a strong eye for design, I develop
            modern digital products that users love and businesses trust.
          </p>
          <MotionTransitionLink
            href="/about"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{
              scale: 1.05,
              y: -3,
            }}
            whileTap={{ scale: 0.95 }}
            transition={{
              duration: 0.3,
              type: "spring",
            }}
            className="!px-4 !py-4 flex flex-row items-center !text-[var(--color-blue)] gap-4 rounded-full !bg-[var(--color-violet)] !font-normal !text-[1rem]"
          >
            About Me
            <MoveRight size={16} />
          </MotionTransitionLink>{" "}
        </motion.div>

        <motion.div
          className="flex flex-col gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {showCaseData.map((showCase) => (
            <motion.div
              key={showCase.id}
              variants={itemVariants}
              whileHover={{
                scale: 1.02,
                transition: { duration: 0.2 },
              }}
              className={`rounded-xl p-4 ${showCase.className} text-[var(--color-foreground-secondary)]`}
            >
              <div
                className="flex items-center justify-between cursor-pointer px-2 !m-4"
                onClick={() => toggleItem(showCase.id)}
              >
                <h4 className="!m-0 text-md font-medium">{showCase.title}</h4>

                <motion.span
                  whileHover={{
                    scale: 1.05,
                  }}
                  className="aspect-square rounded-full p-2 bg-white/10 backdrop-blur-lg border border-white/20 shadow-lg"
                  animate={{
                    rotate: activeId === showCase.id ? 45 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <Plus size={25} />
                </motion.span>
              </div>

              <AnimatePresence>
                {activeId === showCase.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{
                      duration: 0.35,
                      ease: "easeInOut",
                    }}
                    className="overflow-hidden px-2 !m-4"
                  >
                    <p className="pt-4 !m-0 !text-[var(--text-description)]">
                      {showCase.description}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ShowCase;
