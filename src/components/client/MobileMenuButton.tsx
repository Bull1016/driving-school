"use client";

import { type ReactNode, useEffect } from "react";

const VISIBLE_CLASS = "mobile-menu-visible";

/**
 * Opens or closes the theme's mobile menu, which the CSS shows when <body>
 * has `mobile-menu-visible` (script.js did the same). Escape also closes it.
 */
export function MobileMenuButton({
  action,
  className,
  label,
  children,
}: {
  action: "open" | "close";
  className: string;
  label?: string;
  children?: ReactNode;
}) {
  useEffect(() => {
    if (action !== "close") return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") document.body.classList.remove(VISIBLE_CLASS);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [action]);

  const toggle = () =>
    document.body.classList.toggle(VISIBLE_CLASS, action === "open");

  return (
    <div
      className={className}
      role={label ? "button" : undefined}
      tabIndex={label ? 0 : undefined}
      aria-label={label}
      onClick={toggle}
      onKeyDown={(event) => {
        if (label && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          toggle();
        }
      }}
    >
      {children}
    </div>
  );
}
