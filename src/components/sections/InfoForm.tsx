import { useTranslations } from "next-intl";
import type { MessageKey } from "@/content/site";
import { Parallax } from "@/components/client/Parallax";
import { ThemeImage } from "@/components/ui/ThemeImage";

const highlights: MessageKey[] = [
  "lessons_courses",
  "special_weekend_classes",
  "flexibility_reliability_patience_service",
  "road_test_preparation",
];

// Ported from partials/info-form.php. The form is static markup for now:
// Phase 5 turns it into the BookingForm client component with a Server Action.
export function InfoForm() {
  const t = useTranslations();
  return (
    <section
      className="info-form-section"
      style={{ backgroundImage: "url(/images/background/bg-2.jpg)" }}
    >
      <Parallax className="signal-image-one" x={-30}>
        <ThemeImage src="/images/resource/image-1.png" alt="" />
      </Parallax>
      <Parallax className="signal-image-two" x={30}>
        <ThemeImage src="/images/resource/image-2.png" alt="" />
      </Parallax>
      <div className="auto-container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="content-block">
              <div className="sec-title light mb-30">
                <div className="sub-title">{t("enroll_in_a_lesson")}</div>
                <h2>{t("get_appointment_with_qualified_instructors")}</h2>
              </div>
              <ul className="list">
                {highlights.map((key) => (
                  <li key={key}>{t(key)}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="consult-form">
              <h3>{t("book_your_lessons")}</h3>
              <form>
                <div className="row">
                  <div className="form-group col-md-6">
                    <input placeholder={t("first_name")} type="text" />
                  </div>
                  <div className="form-group col-md-6">
                    <input placeholder={t("last_name")} type="text" />
                  </div>
                  <div className="form-group col-md-6">
                    <input placeholder={t("email")} type="email" />
                  </div>
                  <div className="form-group col-md-6">
                    <input placeholder={t("phone")} type="text" />
                  </div>
                  <div className="form-group col-md-12">
                    <input
                      placeholder={t("course_youre_interested_in")}
                      type="text"
                    />
                  </div>
                  <div className="form-group col-md-12">
                    <textarea placeholder={t("message")}></textarea>
                  </div>
                  <div className="form-group col-md-12">
                    <button type="submit" className="theme-btn btn-style-one">
                      <span>{t("get_enrolled")}</span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
