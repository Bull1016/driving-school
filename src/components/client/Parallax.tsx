"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/hooks";

/**
 * Replaces parallax-scroll.js (`data-parallax='{"x": 50}'`): shifts the
 * element by up to `x`/`y` px while it crosses the viewport.
 */
export function Parallax({
  className,
  x = 0,
  y = 0,
  children,
}: {
  className: string;
  x?: number;
  y?: number;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element || reducedMotion) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const viewport = window.innerHeight;
      // 0 when the element enters at the bottom, 1 when it leaves at the top.
      const progress = Math.min(
        Math.max((viewport - rect.top) / (viewport + rect.height), 0),
        1,
      );
      element.style.transform = `translate3d(${x * progress}px, ${y * progress}px, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
      element.style.transform = "";
    };
  }, [x, y, reducedMotion]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
