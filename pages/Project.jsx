"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const Project = () => {
  const projects = [
  {
    id: 1,
    name: "Taskflow",
    icons: [
      "https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/nextdotjs/default.svg",
      "https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/tailwind-css/default.svg",
      "https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/redux/default.svg",
      "https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/authdotjs/default.svg",
      "https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/openai/default.svg",
      "https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/nodejs/default.svg",
      "https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/mongodb/default.svg",
      "https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/expressdotjs/default.svg",
    ],
    description:
      "A modern AI-powered SaaS project management platform that helps teams organize tasks, track progress, collaborate in real time, and improve productivity with intelligent automation and AI-driven insights.",
    subtitle:
      "Next.js • React • Tailwind CSS • Redux Toolkit • OAuth Authentication • OpenAI API • Responsive UI",
    img: "/images/task-2.png",
    link: "https://github.com/balaji-gokul-shapan/ai-saas-product-management",
  },
  {
    id: 2,
    name: "Applify",
    icons: [
      "https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/bootstrap/default.svg",
      "https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/javascript/default.svg",
      "https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/chartdotjs/default.svg",
    ],
    description:
      "A responsive HR management dashboard featuring employee management, analytics, attendance tracking, payroll overview, recruitment workflow, and an intuitive user interface designed for administrators.",
    subtitle:
      "HTML5 • Bootstrap 5 • JavaScript (ES6+) • CSS3 • Responsive Design • Dashboard UI • Chart Integration, Chart JS",
    img: "/images/task-1.png",
    link: "https://github.com/balaji-gokul-shapan/UI-Dashboard",
  },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 60,
    },
    whileHover: {
      y: -10,
      scale: 1.05,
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

  return (
    <section className="flex flex-col items-center gap-8 w-full py-12 px-4 md:px-8 !my-24">
      <motion.h2
        className="text-h2 text-white font-medium text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Projects
      </motion.h2>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-[90%] my-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.6 }}
          >
            <Link
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-4 rounded-xl overflow-hidden"
            >
              <div className="relative w-full aspect-video overflow-hidden rounded-xl">
                <Image
                  src={project.img}
                  alt={project.name}
                  fill
                  sizes="(max-width: 768px) 140vw, 70vw"
                  className="object-fill transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              <div className="flex flex-col gap-2 text-center md:text-left">
                <h3 className="text-h3 text-white font-medium">
                  {project.name}
                </h3>
                <div
                  className="flex w-fit items-center -space-x-2 self-center sm:-space-x-2.5 md:self-start"
                  aria-label={`${project.name} technologies`}
                >
                  {project.icons.map((icon, iconIndex) => (
                    <div
                      key={icon}
                      className="grid size-7 shrink-0 place-items-center overflow-hidden rounded-full border border-white bg-white p-1 shadow-sm sm:size-9 sm:border-2 sm:p-1.5 md:size-10 md:p-2 lg:size-11"
                      style={{ zIndex: 4 - iconIndex }}
                    >
                      <img src={icon} alt="" className="size-full object-contain" />
                    </div>
                  ))}
                </div>
                <h6 className="text-accent">{project.subtitle}</h6>

                <p className="text-gray-300 max-w-5xl mx-auto">{project.description}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Project;
