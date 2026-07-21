"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import CircularBadge from "@/app/utilities/CircularBadge";
import { ArrowDown, Mouse } from "lucide-react";

const toolStackData = [
  {
    id: 1,
    title: "Design",
    items: [
      { heading: "Figma", description: "Product/UI design" },
      { heading: "GSAP", description: "Motion design" },
      { heading: "Framer motion", description: "webstie animation design" },
    ],
  },
  {
    id: 2,
    title: "Development",
    items: [
      { heading: "HTML5, CSS3", description: "Frontend development" },
      { heading: "SCSS, Bootstrap", description: "CSS framework" },
      { heading: "Jquery/Ajax", description: "JS Library" },
      { heading: "React.Js, Next JS", description: "Frontend Web framework" },
      { heading: "MUI, Shadcn, Tailwind CSS", description: "UI framework" },
      { heading: "", description: "" },
      { heading: "Webflow", description: "No-code tool" },
      { heading: "Vercel", description: "Hosting" },

      {
        heading: "React Redux, Zustand",
        description: "State Management Libraries",
      },
    ],
  },
  {
    id: 3,
    title: "Other Tools",
    items: [
      { heading: "Git", description: "" },
      { heading: "RESTs APIs", description: "" },
    ],
  },
];

const StackCard = () => {
  const scrollRef = useRef(null);
  const { contextSafe } = useGSAP();
  const { scrollXProgress } = useScroll({ container: scrollRef });
  const rotate = useTransform(scrollXProgress, [0, 1], [0, 360]);

  const handleWheel = contextSafe((e) => {
    // Only intercept primarily vertical scrolling (standard mouse wheel up/down)
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      if (scrollRef.current) {
        const el = scrollRef.current;
        const targetScroll = el.scrollLeft + e.deltaY;
        const proxy = { x: el.scrollLeft };
        gsap.to(proxy, {
          x: targetScroll,
          duration: 0.6,
          ease: "power2.out",
          overwrite: "auto",
          onUpdate: () => {
            el.scrollLeft = proxy.x;
          },
        });
      }
    }
  });

  return (
    <div className="flex flex-col items-center w-full h-full !py-8 md:!py-16 !p-4">
      {/* Header */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.5 }}
        className="text-[var(--color-blue)] font-semibold !mb-3"
        style={{ fontSize: "var(--text-3xl)" }}
      >
        My tool stack
      </motion.h2>

      {/* Subtitle hint */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="flex items-center gap-2 text-[var(--color-blue)] opacity-50 !mb-10 text-sm"
      >
        <span>Scroll down</span>
        <span className="flex items-center gap-0.5">
          <Mouse size={14} strokeWidth={1.5} />
        </span>
        <span>or swipe</span>
        <ArrowDown size={14} strokeWidth={1.5} className="rotate-[-90deg]" />
      </motion.div>

      {/* Horizontally scrollable cards */}
      <div
        ref={scrollRef}
        onWheel={handleWheel}
        className="w-full flex-1 overflow-x-auto overflow-y-hidden !px-6 md:!px-12 !pb-8 overscroll-x-contain scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        style={{
          WebkitOverflowScrolling: "touch",
        }}
      >
        <div className="flex gap-6 md:gap-8 w-max">
          {toolStackData.map((category, catIndex) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + catIndex * 0.12, duration: 0.5 }}
              className="flex-shrink-0 rounded-2xl border border-[var(--color-blue)]/10 bg-white !p-8 md:!p-10 h-full"
              style={{
                scrollSnapAlign: "start",
                width: "clamp(300px, 45vw, 520px)",
              }}
            >
              {/* Category title */}
              <h4
                className="text-[var(--color-blue)] font-semibold !mb-8"
                style={{ fontSize: "var(--text-xl)" }}
              >
                {category.title}
              </h4>

              {/* Tools grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-6">
                {category.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex flex-col gap-0.5">
                    <span
                      className="text-[var(--color-blue)] font-medium whitespace-nowrap"
                      style={{ fontSize: "var(--text-small)" }}
                    >
                      {item.heading}
                    </span>
                    <span
                      className="text-[var(--color-blue)] opacity-45 font-normal"
                      style={{ fontSize: "clamp(0.7rem, 0.8vw, 0.8rem)" }}
                    >
                      {item.description}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StackCard;
