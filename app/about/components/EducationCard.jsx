"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowDown, Mouse } from "lucide-react";

const toolStackData = [
  {
    id: 1,
    title: "Academic Qualifications",
    // items:[
    //           { heading: "BCA", description: "Product/UI design" },
    // ],
    content: [
      {
        title: "BCA",
        subtitle: "Computer Applications",
        description: "Annai Violet College of Arts & Science, Chennai India",
        summary:
          "Graduated with Distinction, achieving 76.8%, with coursework in Operating Systems, Computer Graphics, Computer Networks, Data Structures & Algorithms, and Database Management Systems, building a strong foundation in computer science and software engineering principles.",
        dateTime: "June 2017 - April 2020",
        others: "Computer Graphics, Database Management System, Software Engineering, Data Structures & Algorithms",
      },
    ],
    // items: [
    //   { heading: "Figma", description: "Product/UI design" },
    //   { heading: "Affinity Photo", description: "Photo editing" },
    //   { heading: "Adobe Illustrator", description: "Vector design" },
    //   { heading: "GSAP", description: "Motion design" },
    //   { heading: "Framer motion", description: "webstie animation design" },
    // ],
  },
  {
    id: 2,
    title: "Technical Certifications",
    // items:[
    //           { heading: "BCA", description: "Product/UI design" },
    // ],
    content: [
      {
        title: "Diploma in Web Designing",
        subtitle: "",
        description: "ALB Computer Institute, Chennai India",
        summary: "Designed website templates and banners using Adobe Photoshop and developed responsive websites using Adobe Dreamweaver. Created clean, user-friendly layouts with proper alignment, visual consistency, and responsive design for desktop, tablet, and mobile devices.",
        dateTime: "oct 2017 - Dec 2017",
      },
    ],
  }
  //   {
  //     id: 2,
  //     title: "Development",
  //     items: [
  //       { heading: "HTML, CSS, JS", description: "Frontend development" },
  //       { heading: "SCSS", description: "CSS framework" },
  //       { heading: "Reactjs", description: "Frontend framework" },
  //       { heading: "Next.js", description: "Frontend framework" },
  //       { heading: "Tailwind css", description: "Hosting" },
  //       { heading: "Webflow", description: "No-code tool" },
  //     ],
  //   },
  //   {
  //     id: 3,
  //     title: "Sound Design",
  //     items: [
  //       { heading: "FL Studio", description: "DAW" },
  //       { heading: "Ableton Live", description: "Music production" },
  //       { heading: "Audition", description: "Audio editing" },
  //     ],
  //   },
];

const EducationCard = () => {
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
        Education Background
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
                width: "clamp(500px, 55vw, 720px)",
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
              {category.items && (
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
              )}
              {category.content && (
                <div>
                  {category.content.map((item, idx) => (
                    <React.Fragment key={idx}>
                      <div className="flex items-center justify-between">
                        <div className="flex flex-row items-center gap-2">
                          <h4 className="text-[var(--color-blue)] font-medium m-0">
                            {item.title}
                          </h4>
                          <h6 className="text-[var(--color-blue)] italic m-0">
                            {item.subtitle}
                          </h6>
                        </div>

                        <small className="text-[var(--color-blue)] font-normal">
                          {item.dateTime}
                        </small>
                      </div>
                      <h6 className="text-[var(--color-surface)]">
                        {item.description}
                      </h6>
                      <small className="text-[var(--color-surface)]">
                        {item.summary}
                      </small>
                      {item.others && (
                      <div className="text-[var(--color-surface-secondary)] !my-2">
                        <span className="text-medium font-medium">{"CourseWorks:"}{" "}</span>
                        {item.others}
                      </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EducationCard;
