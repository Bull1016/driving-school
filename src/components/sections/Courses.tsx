import { useTranslations } from "next-intl";
import { courses } from "@/content/site";
import { Carousel } from "@/components/client/Carousel";
import { ThemeImage } from "@/components/ui/ThemeImage";

// Ported from partials/courses.php.
export function Courses() {
  const t = useTranslations();
  return (
    <section className="driving-courses-section">
      <div
        className="sec-bg"
        style={{ backgroundImage: "url(/images/background/bg-2.jpg)" }}
      ></div>
      <div className="auto-container">
        <div className="top-content row m-0 justify-content-between align-items-center">
          <div className="sec-title light">
            <div className="sub-title">{t("our_courses")}</div>
            <h2>{t("our_educational_driving_courses")}</h2>
          </div>
          <div className="text">
            {t.rich("our_courses_text", { br: () => <br /> })}
          </div>
        </div>
        <div className="project-tab">
          {/* Tab buttons are commented out in the PHP; the empty box keeps its spacing. */}
          <div className="tab-btns-box">
            <div className="tabs-header">
              <ul className="project-tab-btns clearfix"></ul>
            </div>
          </div>
          <div className="outer-box">
            <div className="p-tabs-content">
              <div className="p-tab active-tab" id="p-tab-1">
                <Carousel
                  breakpoints={{ 0: 1, 768: 2, 992: 3 }}
                  items={courses.map((course) => (
                    <div
                      key={course.titleKey}
                      className="col-lg-12 course-block"
                    >
                      <div className="inner-box">
                        <div className="image">
                          <ThemeImage src={course.image} alt="" />
                        </div>
                        <div className="lower-content">
                          <h4>
                            <a href={course.href}>{t(course.titleKey)}</a>
                          </h4>
                          <div className="text">{t(course.descriptionKey)}</div>
                          <div className="course-info">
                            <div className="instructor">
                              <div className="thumb">
                                <ThemeImage
                                  src={course.instructor.image}
                                  alt=""
                                />
                              </div>
                              <h5>{course.instructor.name}</h5>
                              <div className="designation">
                                {t("instructor")}
                              </div>
                            </div>
                            <div className="price">
                              <div className="thumb">
                                <ThemeImage src={course.priceImage} alt="" />
                              </div>
                              <h5>{course.price}</h5>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
