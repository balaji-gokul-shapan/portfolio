"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue } from "framer-motion";
import Image from "next/image";

const carouselData = [
  {
    id: 1,
    productImg:
      "https://images.unsplash.com/5/unsplash-kitsune-4.jpg?ixlib=rb-0.3.5&ixid=eyJhcHBfaWQiOjEyMDd9&s=bc01c83c3da0425e9baa6c7a9204af81",
  },
  {
    id: 2,
    productImg:
      "https://images.unsplash.com/5/unsplash-kitsune-4.jpg?ixlib=rb-0.3.5&ixid=eyJhcHBfaWQiOjEyMDd9&s=bc01c83c3da0425e9baa6c7a9204af81",
  },
  {
    id: 3,
    productImg:
      "https://images.unsplash.com/5/unsplash-kitsune-4.jpg?ixlib=rb-0.3.5&ixid=eyJhcHBfaWQiOjEyMDd9&s=bc01c83c3da0425e9baa6c7a9204af81",
  },
  {
    id: 4,
    productImg:
      "https://images.unsplash.com/5/unsplash-kitsune-4.jpg?ixlib=rb-0.3.5&ixid=eyJhcHBfaWQiOjEyMDd9&s=bc01c83c3da0425e9baa6c7a9204af81",
  },
  {
    id: 5,
    productImg:
      "https://images.unsplash.com/5/unsplash-kitsune-4.jpg?ixlib=rb-0.3.5&ixid=eyJhcHBfaWQiOjEyMDd9&s=bc01c83c3da0425e9baa6c7a9204af81",
  },
];

export default function Carousel() {
  const x = useMotionValue(0);
  const direction = useRef(1);
  const position = useRef(0);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      direction.current = window.scrollY > lastScrollY ? 1 : -1;
      lastScrollY = window.scrollY;
    };

    window.addEventListener("scroll", handleScroll);
    let animationFrame;

    const animate = () => {
      position.current += direction.current * 1.5;

      const loopWidth =
        (window.innerWidth < 640
          ? 260
          : window.innerWidth < 1024
            ? 340
            : 470) * carouselData.length;

      if (position.current <= -loopWidth) {
        position.current += loopWidth;
      }

      if (position.current >= 0) {
        position.current -= loopWidth;
      }

      x.set(position.current);

      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(animationFrame);
    };
  }, [x]);

  return (
    <section className="overflow-hidden min-h-screen flex items-center py-10 w-full">
      <motion.div
        style={{ x }}
        className="flex gap-4 md:gap-8 lg:gap-12 w-max"
      >
        {[...carouselData, ...carouselData, ...carouselData].map(
          (item, index) => (
            <div
              key={index}
              className={`
                relative overflow-hidden rounded-2xl shrink-0
                w-[220px] h-[300px]
                sm:w-[260px] sm:h-[360px]
                md:w-[320px] md:h-[420px]
                lg:w-[420px] lg:h-[500px]
                ${index % 2 === 0
                  ? "rotate-3 md:rotate-6 lg:rotate-12"
                  : "-rotate-3 md:-rotate-6 lg:-rotate-12"}
              `}
            >
              <Image
                src={item.productImg}
                alt=""
                fill
                className="object-cover"
              />
            </div>
          )
        )}
      </motion.div>
    </section>
  );
}