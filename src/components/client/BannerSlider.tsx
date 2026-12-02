"use client";

import type { CSSProperties, ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { useHydrated } from "@/lib/hooks";

export interface BannerSlide {
  image: string;
  /** Extra classes on .content-box (the PHP slides differ in alignment). */
  boxClassName?: string;
  innerClassName?: string;
  heading: ReactNode;
}

// `swiper-container` keeps the theme's selectors working.
const SLIDER_CLASS = "swiper-container banner-slider";

function SlideContent({ slide }: { slide: BannerSlide }) {
  return (
    <div className="content-outer">
      <div className={`content-box ${slide.boxClassName ?? ""}`}>
        <div className={`inner ${slide.innerClassName ?? ""}`}>
          <h1>{slide.heading}</h1>
        </div>
      </div>
    </div>
  );
}

const background = (slide: BannerSlide): CSSProperties => ({
  backgroundImage: `url(${slide.image})`,
});

/**
 * Swiper banner with the options script.js passed to `new Swiper('.banner-slider')`.
 * Swiper React reads the clock while rendering, which a prerender forbids, so
 * the server renders the same markup statically with the first slide active.
 */
export function BannerSlider({ slides }: { slides: BannerSlide[] }) {
  const t = useTranslations();
  const hydrated = useHydrated();

  return (
    <>
      {hydrated ? (
        <Swiper
          className={SLIDER_CLASS}
          modules={[Autoplay, Navigation]}
          loop
          grabCursor
          speed={1400}
          resistanceRatio={0.6}
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          navigation={{
            prevEl: ".banner-slider-button-prev",
            nextEl: ".banner-slider-button-next",
          }}
        >
          {slides.map((slide, i) => (
            <SwiperSlide key={i} style={background(slide)}>
              <SlideContent slide={slide} />
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        <div className={`swiper ${SLIDER_CLASS}`}>
          <div className="swiper-wrapper">
            {slides.map((slide, i) => (
              <div
                key={i}
                className={
                  i === 0 ? "swiper-slide swiper-slide-active" : "swiper-slide"
                }
                style={background(slide)}
              >
                <SlideContent slide={slide} />
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="banner-slider-nav">
        <button
          type="button"
          className="banner-slider-control banner-slider-button-prev"
          aria-label={t("previous")}
        >
          <span>
            <i className="flaticon-left-arrow"></i>
          </span>
        </button>
        <button
          type="button"
          className="banner-slider-control banner-slider-button-next"
          aria-label={t("next")}
        >
          <span>
            <i className="flaticon-left-arrow"></i>
          </span>
        </button>
      </div>
    </>
  );
}
