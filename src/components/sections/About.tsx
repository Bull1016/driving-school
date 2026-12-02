import { useTranslations } from "next-intl";
import { site } from "@/content/site";
import { ThemeImage } from "@/components/ui/ThemeImage";

// Ported from partials/about.php.
export function About() {
  const t = useTranslations();
  return (
    <section className="about-section pt-0">
      <div className="auto-container">
        <div className="row">
          <div className="col-lg-6">
            <div className="image-block">
              <div className="image-one">
                <ThemeImage src="/images/resource/image-1.jpg" alt="" />
              </div>
              <div className="image-two">
                <ThemeImage src="/images/resource/image-2.jpg" alt="" />
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="content-block">
              <div className="sec-title mb-20">
                <div className="sub-title">{t("learn_to_drive_safely")}</div>
                <h2>{t("we_are_an_experienced_school")}</h2>
              </div>
              <div className="bottom-content">
                <h4>{t("book_an_appointment_today")}</h4>
                <div className="contact-number">
                  <a href={`tel:${site.phone}`}>
                    <i className="fa fa-phone-volume"></i> {site.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
