"use client";

import { type ReactNode, useRef } from "react";
import { useInViewOnce, usePrefersReducedMotion } from "@/lib/hooks";

/**
 * WOW.js replacement: plays an animate.css animation (`animation`, e.g.
 * "fadeInLeft") the first time the element enters the viewport. Elements
 * already visible on load, or without JavaScript, are simply shown.
 */
export function Reveal({
  className,
  animation,
  duration = "1500ms",
  delay = "0ms",
  children,
}: {
  className: string;
  animation: string;
  duration?: string;
  delay?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInViewOnce(ref);
  const reducedMotion = usePrefersReducedMotion();

  const hidden = inView === false && !reducedMotion;
  const animate = inView === true && !reducedMotion;

  return (
    <div
      ref={ref}
      className={`${className} wow ${animation}${animate ? " animated" : ""}`}
      style={{
        visibility: hidden ? "hidden" : undefined,
        animationDuration: duration,
        animationDelay: delay,
        animationName: animate ? animation : "none",
      }}
    >
      {children}
    </div>
  );
}
