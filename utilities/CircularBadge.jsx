"use client";

import {  motion } from "framer-motion";
import { MoveUpLeft } from "lucide-react";
import { useState } from "react";
import Popup from "./Popup";

export default function CircularBadge({ title, count, className, isPopup, popupTitle, popupContent, customRotate }) {
  const titleText = Array.isArray(title) ? `${title.join(" • ")}` : ` ${title}`;
  const titleData = title && `• ${Array(count).fill(titleText).join(" • ")}`;
  const [openPopup, setOpenPopup] = useState(false);

  return (
    <div className="relative w-[clamp(100px,18vw,220px)] h-[clamp(100px,18vw,220px)]">
      {/* Rotating Circle */}
      <motion.div
        {...(customRotate
          ? { style: { rotate: customRotate } }
          : {
              animate: { rotate: 360 },
              transition: {
                duration: 15,
                repeat: Infinity,
                ease: "linear",
              },
            })}
        className="absolute inset-0 pointer-events-none"
      >
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Background Circle */}
          <circle cx="100" cy="100" r="90" fill={className} />

          {/* Circular Text Path */}
          <defs>
            <path
              id="circlePath"
              d="
                M 100,100
                m -65,0
                a 65,65 0 1,1 130,0
                a 65,65 0 1,1 -130,0
              "
            />
          </defs>

          {/* Circular Text */}
          <text
            fill="#24326D"
            fontSize="11"
            fontWeight="600"
            letterSpacing="2.3"
          >
            <textPath href="#circlePath" startOffset="0%">
              {titleData}
            </textPath>
          </text>

          {/* Inner Circle */}
          {title && (
            <circle
              cx="100"
              cy="100"
              r="45"
              fill="none"
              stroke="#fff"
              strokeWidth="1.5"
            />
          )}
        </svg>
      </motion.div>

      {/* Clickable overlay — non-rotating, always receives clicks */}
      <div
        className="absolute inset-0 z-10 rounded-full"
        style={{ cursor: isPopup ? "pointer" : "default" }}
        onClick={isPopup ? () => setOpenPopup(true) : undefined}
      />

      {title && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <MoveUpLeft
            size={28}
            strokeWidth={1.8}
            className="text-[var(--color-blue)] rotate-95"
          />
        </div>
      )}

      {isPopup && (
        <Popup isOpen={openPopup} onClose={() => setOpenPopup(false)} title={popupTitle}>
          <div>{popupContent}</div>
        </Popup>
      )}
    </div>
  );
}
