"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue } from "framer-motion";
import Image from "next/image";

const carouselData = [
  {
    id: 1,
    Lang: "React Js",
    icon: "https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/react/default.svg",
    className: "bg-sky-200 rotate-12",
  },
  {
    id: 2,
    Lang: "Next",
    icon: "https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/nextdotjs/default.svg",
    className: "bg-neutral-600 rotate-24",
  },
  {
    id: 3,
    Lang: "JQuery",
    icon: "https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/jquery/mono.svg",
    className: "bg-zinc-400 rotate-18",
  },
  {
    id: 4,
    Lang: "Tailwind CSS",
    icon: "https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/tailwind-css/default.svg",
    className: "bg-sky-200",
  },
  {
    id: 5,
    Lang: "Figma",
    icon: "https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/figma/default.svg",
    className: "bg-stone-900 -rotate-32",
  },
];

export default function StackCarousel() {
  const x = useMotionValue(0);
  const direction = useRef(1);
  const position = useRef(0);
  const trackRef = useRef(null);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let animationFrame;

    const handleScroll = () => {
      direction.current = window.scrollY > lastScrollY ? 1 : -1;
      lastScrollY = window.scrollY;
    };

    window.addEventListener("scroll", handleScroll);

    const animate = () => {
      const track = trackRef.current;

      if (track) {
        const loopWidth = track.scrollWidth / 3;

        position.current += direction.current * 1.5;

        if (position.current <= -loopWidth) {
          position.current += loopWidth;
        }

        if (position.current >= 0) {
          position.current -= loopWidth;
        }

        x.set(position.current);
      }

      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(animationFrame);
    };
  }, [x]);

  const items = [
    ...carouselData,
    ...carouselData,
    ...carouselData,
  ];

  return (
    <section className="w-full max-w-[100vw] overflow-hidden flex items-center py-10 h-screen shadow-t-2xl">
      <motion.div
        ref={trackRef}
        style={{ x }}
        className="flex flex-row items-center w-max py-64 bg-[#ECEEF3] rounded-2xl"
      >
        {items.map((item, index) => (
          <div
            key={`${item.id}-${index}`}
            className="flex flex-col items-center justify-center h-[30vh] lg:h-[50vh] shrink-0"
          >
            {/* Top Icon */}
            <div
              className={`flex items-center justify-center h-[100px] w-[100px] aspect-square relative bottom-18 mb-12 rounded-full ${
                index % 2 === 0 ? item.className : ""
              }`}
            >
              {index % 2 === 0 && (
                <Image
                  src={item.icon}
                  alt={item.Lang}
                  width={50}
                  height={50}
                  className="object-contain"
                />
              )}
            </div>

            {/* Text */}
            <div className="flex flex-row items-center gap-8 !px-8">
              <span className="inline-block bg-[var(--color-border)] h-4 w-4 rounded-full shrink-0" />

              <h1 className="text-[var(--color-blue)] font-medium whitespace-nowrap">
                {item.Lang}
              </h1>
            </div>

            {/* Bottom Icon */}
            <div
              className={`flex items-center justify-center h-[100px] w-[100px] aspect-square relative top-18 mt-12 rounded-full ${
                index % 2 !== 0 ? item.className : ""
              }`}
            >
              {index % 2 !== 0 && (
                <Image
                  src={item.icon}
                  alt={item.Lang}
                  width={50}
                  height={50}
                  className="object-contain"
                />
              )}
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}