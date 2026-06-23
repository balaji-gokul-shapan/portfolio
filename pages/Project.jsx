"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const Project = () => {
  const projects = [
    {
      id: 1,
      name: "Project 1",
      description: "Description of Project 1",
      subtitle: "Subtitle of Project 1",
      img: "https://images.unsplash.com/5/unsplash-kitsune-4.jpg?ixlib=rb-0.3.5&ixid=eyJhcHBfaWQiOjEyMDd9&s=bc01c83c3da0425e9baa6c7a9204af81",
      link: "https://github.com",
    },
    {
      id: 2,
      name: "Project 2",
      description: "Description of Project 2",
      subtitle: "Subtitle of Project 2",
      img: "https://images.unsplash.com/5/unsplash-kitsune-4.jpg?ixlib=rb-0.3.5&ixid=eyJhcHBfaWQiOjEyMDd9&s=bc01c83c3da0425e9baa6c7a9204af81",
      link: "https://github.com",
    },
    {
      id: 3,
      name: "Project 3",
      description: "Description of Project 3",
      subtitle: "Subtitle of Project 3",
      img: "https://images.unsplash.com/5/unsplash-kitsune-4.jpg?ixlib=rb-0.3.5&ixid=eyJhcHBfaWQiOjEyMDd9&s=bc01c83c3da0425e9baa6c7a9204af81",
      link: "https://github.com",
    },
    {
      id: 4,
      name: "Project 4",
      description: "Description of Project 4",
      subtitle: "Subtitle of Project 4",
      img: "https://images.unsplash.com/5/unsplash-kitsune-4.jpg?ixlib=rb-0.3.5&ixid=eyJhcHBfaWQiOjEyMDd9&s=bc01c83c3da0425e9baa6c7a9204af81",
      link: "https://github.com",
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
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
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
