"use client";

import type { ReactNode } from "react";
import { useScrolledPast } from "@/lib/hooks";

/**
 * <header> of the theme with the sticky behaviour of script.js (headerStyle):
 * past 100px, `fixed-header` reveals `.sticky-header`, which slides in.
 */
export function HeaderShell({
  children,
  sticky,
  after,
}: {
  children: ReactNode;
  sticky: ReactNode;
  after: ReactNode;
}) {
  const fixed = useScrolledPast(100);
  return (
    <header
      className={`main-header header-style-one${fixed ? " fixed-header" : ""}`}
    >
      {children}
      <div className={`sticky-header${fixed ? " animated slideInDown" : ""}`}>
        {sticky}
      </div>
      {after}
    </header>
  );
}
