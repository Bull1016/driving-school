import { useTranslations } from "next-intl";
import { testimonials } from "@/content/site";
import { Carousel } from "@/components/client/Carousel";
import { ThemeImage } from "@/components/ui/ThemeImage";

// Ported from partials/testimonials.php.
export function Testimonials() {
  const t = useTranslations();
  return (
    <section className="testimonials-section">
      <div
        className="sec-bg"
        style={{ backgroundImage: "url(/images/background/bg-5.jpg)" }}
      ></div>
      <div className="auto-container">
        <div className="top-content">
          <div className="sec-title text-center mb-30">
            <div className="sub-title">{t("what_our_clients_are_saying")}</div>
            <h2>{t("customer_testimonials")}</h2>
          </div>
        </div>
        <div className="row">
          <Carousel
            breakpoints={{ 0: 1, 1200: 2 }}
            items={testimonials.map((review, i) => (
              <div key={i} className="col-lg-12 testimonial-block">
                <div className="inner-box">
                  <div className="author-info">
                    <div className="thumb">
                      <ThemeImage src={review.image} alt="" />
                    </div>
                    <h4>{review.name}</h4>
                    <div className="location">{review.location}</div>
                  </div>
                  <div className="content">
                    <div className="rating-info">
                      <h5>{review.title}</h5>
                      <div className="rating">
                        {Array.from({ length: review.rating }, (_, star) => (
                          <span key={star} className="fas fa-star"></span>
                        ))}
                      </div>
                    </div>
                    <div className="text">{review.text}</div>
                  </div>
                </div>
              </div>
            ))}
          />
        </div>
      </div>
    </section>
  );
}
