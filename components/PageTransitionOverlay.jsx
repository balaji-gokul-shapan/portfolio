"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import gsap from "gsap";

export default function PageTransitionOverlay() {
  const pathname = usePathname();

  useEffect(() => {
    const overlay = document.getElementById("transition-overlay");

    if (!overlay) return;

    gsap.to(overlay, {
      y: "-100%",
      duration: 0.6,
      ease: "power3.inOut",
      delay: 0.1,
      onComplete: () => {
        gsap.set(overlay, { y: "100%" });
      },
    });
  }, [pathname]);

  return (
    <>
      <Script
        src="https://cdn.jsdelivr.net/npm/ldrs/dist/auto/grid.js"
        strategy="afterInteractive"
        type="module"
      />
      <div
        id="transition-overlay"
        className="fixed inset-0 !z-[9999] bg-[var(--color-secondary-light)] pointer-events-none flex items-center justify-center"
        style={{ transform: "translateY(100%)" }}
      >
        <l-grid size="80" speed="1.5" color="#06375e"></l-grid>
      </div>
    </>
  );
}