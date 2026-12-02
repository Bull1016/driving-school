"use client";

import { type ReactNode, useRef } from "react";
import { useTranslations } from "next-intl";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { useHydrated } from "@/lib/hooks";

/** Bootstrap 4 breakpoints (min width in px), so the static fallback can use its grid. */
type Breakpoint = 0 | 576 | 768 | 992 | 1200;
const infix: Record<Breakpoint, string> = {
  0: "",
  576: "-sm",
  768: "-md",
  992: "-lg",
  1200: "-xl",
};

/**
 * Replaces the theme's Owl carousels (`.theme_carousel` + data-options).
 * Navigation and dots reuse Owl's markup (.owl-theme .owl-nav/.owl-dots), so
 * the theme decides per section which of them are visible.
 * Swiper React reads the clock while rendering, which a prerender forbids, so
 * the server renders the first view statically with Bootstrap columns.
 */
export function Carousel({
  items,
  breakpoints,
}: {
  items: ReactNode[];
  /** Min width (px) → items per view, like Owl's "responsive" option. */
  breakpoints: Partial<Record<Breakpoint, 1 | 2 | 3 | 4 | 6>>;
}) {
  const t = useTranslations();
  const hydrated = useHydrated();
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const dotsRef = useRef<HTMLDivElement>(null);

  // Swiper's loop needs more slides than are visible; Owl cloned items for
  // the same reason. Duplicates are hidden from assistive technology.
  const maxPerView = Math.max(...Object.values(breakpoints).map(Number));
  const copies = Math.ceil((maxPerView + 1) / items.length);
  const slides = Array.from({ length: copies }, () => items).flat();

  const staticColumns = Object.entries(breakpoints)
    .map(
      ([width, n]) =>
        `col${infix[Number(width) as Breakpoint]}-${12 / Number(n)}`,
    )
    .join(" ");

  return (
    // w-100 + min-width: 0 keep Swiper from growing inside the theme's flex rows.
    <div className="owl-theme w-100" style={{ minWidth: 0 }}>
      {hydrated ? (
        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          loop
          speed={1000}
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          autoHeight
          breakpoints={Object.fromEntries(
            Object.entries(breakpoints).map(([width, n]) => [
              width,
              { slidesPerView: n },
            ]),
          )}
          navigation
          pagination={{
            clickable: true,
            bulletClass: "owl-dot",
            bulletActiveClass: "active",
            renderBullet: (index, className) =>
              `<button type="button" class="${className}" aria-label="${t("go_to_slide", { number: index + 1 })}"><span></span></button>`,
          }}
          // The nav/dots live outside the Swiper element; hand them over before init.
          onBeforeInit={(swiper) => {
            Object.assign(swiper.params.navigation as object, {
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            });
            Object.assign(swiper.params.pagination as object, {
              el: dotsRef.current,
            });
          }}
        >
          {slides.map((item, i) => (
            <SwiperSlide key={i} aria-hidden={i >= items.length || undefined}>
              {item}
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        <div className="d-flex overflow-hidden">
          {items.map((item, i) => (
            <div key={i} className={`${staticColumns} px-0`}>
              {item}
            </div>
          ))}
        </div>
      )}
      <div className="owl-nav">
        <button
          ref={prevRef}
          type="button"
          className="owl-prev"
          aria-label={t("previous")}
        />
        <button
          ref={nextRef}
          type="button"
          className="owl-next"
          aria-label={t("next")}
        />
      </div>
      <div ref={dotsRef} className="owl-dots"></div>
    </div>
  );
}
