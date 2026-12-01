"use client";

import { useTranslations } from "next-intl";
import { useScrolledPast } from "@/lib/hooks";

export function ScrollToTop() {
  const t = useTranslations();
  const visible = useScrolledPast(100);
  return (
    <button
      type="button"
      className="scroll-to-top scroll-to-target"
      // The theme hides it with display: none; script.js faded it in.
      style={{ display: visible ? "block" : "none" }}
      aria-label={t("scroll_to_top")}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <span className="flaticon-right-arrow-4"></span>
    </button>
  );
}
