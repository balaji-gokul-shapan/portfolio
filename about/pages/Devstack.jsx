"use client";
import { motion } from "framer-motion";
import React, { useState } from "react";
import { AnimatedLines } from "./AnimatedLines";
import CircularBadge from "@/app/utilities/CircularBadge";
import StackCard from "../components/StackCard";
const Devstack = () => {
  const stack = [
    {
      id: 1,
      title: "Stack tools",
      className: "#bbe6ac",
      count: 4,
      isPopup: true,
      popupTitle: "Stack Tools",
      popupContent: <StackCard/>    },
    { id: 2, title: "", className: "#c5f0fd" },
    { id: 3, title: "", className: "#edd9f2" },
    {
      id: 4,
      title: "Favorites",
      className: "#bbe6ac",
      count: 5,
      isPopup: true,
      popupTitle: "Favorites",
      popupContent:
        "Figma for design, VS Code as my editor, Git for version control, Vercel for deployments, and TypeScript for type-safe development.",
    },
    { id: 5, title: "", className: "#eceef3" },
    { id: 6, title: "", className: "#f5c3b4" },
  ];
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
  return (
    <div className="flex items-center h-screen container-responsive-xl h-screen !my-32 md:!my-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col gap-8">
          {/* Rotating Circle */}
          <motion.div
            initial={{ rotate: 90, opacity: 0 }}
            whileInView={{ rotate: -35, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-20 h-20 md:w-32 md:h-32 rounded-full aspect-square flex items-center justify-center bg-[var(--color-green)] text-[var(--color-foreground-secondary)]"
          >
            <span className="text-xs md:text-sm font-medium">Cutting Edge</span>
          </motion.div>

          {/* Text Content */}
          <motion.div
            className="max-w-7xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.h4
              variants={itemVariants}
              className="text-2xl md:text-5xl font-medium leading-tight"
            >
              My development stack is focused on performance & accessibility
              with delightful UI and Responsive Web interactions.
            </motion.h4>
          </motion.div>
          <AnimatedLines
            lines={[
              "Alongside frontend development, I have hands-on experience in",
              "UI/UX design. I enjoy creating wireframes, prototypes, and modern user",
              "interfaces that enhance usability and provide seamless user experiences across web applications.",
            ]}
          />
        </div>
        <div className="grid grid-cols-2 gap-x-12 items-center gap-y-8">
          {stack.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{
                scale: 1,
                opacity: 1,
                ...(item.isRotate && { rotate: 360 }),
              }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: item.id * 0.1,
                ...(item.isRotate && {
                  rotate: {
                    duration: 10,
                    repeat: Infinity,
                    ease: "linear",
                  },
                }),
              }}
              // transition={{
              //   duration: 0.5,
              //   delay: item.id * 0.1,
              // }}
              // className={`rounded-full h-40 w-40 flex items-center justify-center ${item.className} ${index % 2 === 1 ? "translate-y-20" : ""} `}
            >
              <CircularBadge
                key={item.id}
                isPopup={item.isPopup}
                count={item.count}
                title={item.title}
                className={item.className}
                popupTitle={item.popupTitle}
                popupContent={item.popupContent}
              />
              {/* {item.title} */}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Devstack;
