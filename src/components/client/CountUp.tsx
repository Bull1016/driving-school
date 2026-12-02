"use client";

import { useEffect, useRef, useState } from "react";
import { useInViewOnce, usePrefersReducedMotion } from "@/lib/hooks";

/**
 * Counts from 0 to `value` (linearly, like script.js) the first time it
 * scrolls into view. The server renders the final value, so it reads right
 * without JavaScript.
 */
export function CountUp({
  value,
  duration = 3000,
  className,
}: {
  value: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInViewOnce(ref);
  const reducedMotion = usePrefersReducedMotion();
  // Last animated value; only written from animation frames.
  const [animated, setAnimated] = useState<number | null>(null);

  useEffect(() => {
    if (reducedMotion || !inView) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setAnimated(Math.floor(progress * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reducedMotion, value, duration]);

  const current =
    reducedMotion || inView === null ? value : inView ? (animated ?? 0) : 0;

  return (
    <span ref={ref} className={className}>
      {current}
    </span>
  );
}
