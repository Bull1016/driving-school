import { useTranslations } from "next-intl";
import { site } from "@/content/site";
import { ThemeImage } from "@/components/ui/ThemeImage";

// Ported from partials/driving-info.php. `data-parallax` is kept for the
// Phase 4 parallax hook; it has no effect on its own.
export function DrivingInfo() {
  const t = useTranslations();
  return (
    <section className="driving-info-section">
      <div className="traffic-cone" data-parallax='{"y": 30}'>
        <ThemeImage src="/images/resource/image-8.jpg" alt="" />
      </div>
      <div className="auto-container">
        <div className="row">
          <div className="col-lg-6">
            <div className="image-block">
              <div className="image" data-parallax='{"x": 50}'>
                <ThemeImage src="/images/resource/image-7.jpg" alt="" />
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="content-block">
              <div className="sec-title mb-20">
                <div className="sub-title">
                  {t("countless_benefits_of", { name: site.name })}
                </div>
                <h2>
                  {t("modern_technologies")} <br /> {t("for_much_easier_driving")}
                </h2>
              </div>
              <div className="icon-box">
                <div className="icon">
                  <ThemeImage src="/images/icons/icon-7.png" alt="" />
                </div>
                <div className="content">
                  <h4>{t("learn_from_experienced_teachers")}</h4>
                </div>
              </div>
              <div className="icon-box">
                <div className="icon">
                  <ThemeImage src="/images/icons/icon-8.png" alt="" />
                </div>
                <div className="content">
                  <h4>{t("covering_all_aspects_of_safe_driving")}</h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
