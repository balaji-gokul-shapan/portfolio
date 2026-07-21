"use client";

import { MoveUpLeft } from "lucide-react";
import { useState } from "react";
import { SpinningText } from "@/components/ui/spinning-text";
import Popup from "./Popup";

export default function CircularBadge({
  title,
  count = 4,
  className,
  isPopup,
  popupTitle,
  popupContent,
  customRotate,
}) {
  const [openPopup, setOpenPopup] = useState(false);
  // const label = Array.isArray(title) ? title.join(" - ") : title;
  const spinningLabel = popupTitle ? Array(count).fill(popupTitle).join(" - ") : "";
  const spinVariants = customRotate ? { container: { visible: { rotate: customRotate } } } : undefined;

  return (
    <div className="relative h-[clamp(100px,18vw,220px)] w-[clamp(100px,18vw,220px)] shrink-0">
      <div
        className="absolute inset-0 rounded-full"
        style={{ backgroundColor: className }}
      />

      {spinningLabel && (
        <SpinningText
          duration={15}
          radius={8.4}
          variants={spinVariants}
          className="pointer-events-none absolute inset-0 text-[10px] font-semibold uppercase text-[var(--color-blue)] sm:text-[10px] md:text-sm"
        >
          {" - "}{spinningLabel}
        </SpinningText>
      )}

      {title && (
        <div className="pointer-events-none absolute inset-[27%] rounded-full border border-white" />
      )}

      <div
        className="absolute inset-0 z-10 rounded-full"
        style={{ cursor: isPopup ? "pointer" : "default" }}
        onClick={isPopup ? () => setOpenPopup(true) : undefined}
      />

      {title && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <MoveUpLeft
            size={28}
            strokeWidth={1.8}
            className="rotate-95 text-[var(--color-blue)]"
          />
        </div>
      )}

      {isPopup && (
        <Popup
          isOpen={openPopup}
          onClose={() => setOpenPopup(false)}
          title={popupTitle}
        >
          <div>{popupContent}</div>
        </Popup>
      )}
    </div>
  );
}
