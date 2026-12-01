import { useTranslations } from "next-intl";

// Ported from partials/banner.php. Until the Swiper slider lands (Phase 4),
// only the first slide shows: it carries `swiper-slide-active`, which the
// theme CSS needs to reveal the heading.
export function Banner() {
  const t = useTranslations();
  return (
    <section className="banner-section">
      <div className="swiper-container banner-slider">
        <div className="swiper-wrapper">
          <div
            className="swiper-slide swiper-slide-active"
            style={{ backgroundImage: "url(/images/main-slider/image-1.jpg)" }}
          >
            <div className="content-outer">
              <div className="content-box justify-content-center">
                <div className="inner text-center">
                  <h1>{t("helping_you_to_make_yourself_an_expert_driver")}</h1>
                </div>
              </div>
            </div>
          </div>
          <div
            className="swiper-slide"
            style={{ backgroundImage: "url(/images/main-slider/image-2.jpg)" }}
          >
            <div className="content-outer">
              <div className="content-box">
                <div className="inner">
                  <h1>{t("individually_tailored_driving_programs")}</h1>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="banner-slider-nav">
        <div className="banner-slider-control banner-slider-button-prev">
          <span>
            <i className="flaticon-left-arrow"></i>
          </span>
        </div>
        <div className="banner-slider-control banner-slider-button-next">
          <span>
            <i className="flaticon-left-arrow"></i>
          </span>
        </div>
      </div>
    </section>
  );
}
