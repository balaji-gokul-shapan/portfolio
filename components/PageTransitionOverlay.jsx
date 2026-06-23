"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

export default function PageTransitionOverlay() {
  const pathname = usePathname();

  useEffect(() => {
    const overlay = document.getElementById("transition-overlay");
    if (overlay) {
      // Whenever the pathname changes, the new page has loaded.
      // Animate the overlay OUT (sliding up).
      gsap.to(overlay, {
        y: "-100%",
        duration: 0.6,
        ease: "power3.inOut",
        delay: 0.1, // a tiny pause to ensure DOM is ready
        onComplete: () => {
          // Reset the overlay back to the bottom so it's ready for the next click
          gsap.set(overlay, { y: "100%" });
        },
      });
    }
  }, [pathname]);

  return (
    <div
      id="transition-overlay"
      className="fixed inset-0 z-[9999] bg-[var(--color-blue)] pointer-events-none flex items-center justify-center translate-y-[100%]"
    >
      <div className="w-16 h-16 border-4 border-[#bbe6ac] border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
}
