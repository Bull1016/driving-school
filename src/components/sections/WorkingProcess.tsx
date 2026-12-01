import { useTranslations } from "next-intl";
import type { MessageKey } from "@/content/site";
import { ThemeImage } from "@/components/ui/ThemeImage";

const steps: MessageKey[] = [
  "choose_a_course_with_right_package",
  "start_your_course_with_our_instructors",
  "pass_your_road_test_get_license",
];

// Ported from partials/working-process.php.
export function WorkingProcess() {
  const t = useTranslations();
  return (
    <section className="working-process-section">
      <div className="background-icon">
        <ThemeImage src="/images/icons/icon-12.png" alt="" />
      </div>
      <div className="auto-container">
        <div className="top-content">
          <div className="sec-title text-center mb-30">
            <div className="sub-title">{t("learning_drive_is_easy_with_us")}</div>
            <h2>{t("how_we_works")}</h2>
          </div>
        </div>
        <div className="wrapper-box">
          <div className="row">
            {steps.map((key, i) => (
              <div
                key={key}
                className={`col-lg-4 col-md-6 process-block${i === 1 ? " active" : ""}`}
              >
                <div className="inner-box">
                  <div className="count">{String(i + 1).padStart(2, "0")}</div>
                  <div className="content">
                    <div>
                      <h4>{t(key)}</h4>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
