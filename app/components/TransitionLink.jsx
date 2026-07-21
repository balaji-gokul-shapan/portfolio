"use client";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import gsap from "gsap";

export default function TransitionLink({ href, children, onClick, ...props }) {
  const router = useRouter();
  const pathname = usePathname();

  const handleTransition = (e) => {
    // If the link opens in a new tab or is an external link, let the default behavior happen
    if (props.target === "_blank" || href.startsWith("http")) {
      if (onClick) onClick(e);
      return;
    }

    // If the user clicks a link to the exact same page they are already on, don't transition
    if (pathname === href) {
      if (onClick) onClick(e);
      return;
    }

    e.preventDefault();
    if (onClick) onClick(e);

    const overlay = document.getElementById("transition-overlay");
    if (overlay) {
      // Animate the overlay IN (sliding up from the bottom)
      gsap.to(overlay, {
        y: "0%",
        duration: 0.6,
        ease: "power3.inOut",
        onComplete: () => {
          // Once the screen is completely covered, trigger the actual route change
          router.push(href);
        },
      });
    } else {
      router.push(href);
    }
  };

  return (
    <Link href={href} onClick={handleTransition} {...props}>
      {children}
    </Link>
  );
}
