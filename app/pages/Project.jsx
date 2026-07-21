"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const Project = () => {
  const projects = [
    {
      id: 1,
      name: "Taskflow",
      description: "AI Saas web Application",
      subtitle: "Subtitle of Project 1",
      img: "/images/task-2.png",
      link: "https://github.com/balaji-gokul-shapan/ai-saas-product-management",
    },
    {
      id: 2,
      name: "Applify",
      description: "HR Dashboard UI",
      subtitle: "Subtitle of Project 2",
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

                <p className="text-primary">{project.subtitle}</p>

                <p className="text-gray-300">{project.description}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Project;
