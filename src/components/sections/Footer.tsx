import { cacheLife } from "next/cache";
import { useTranslations } from "next-intl";
import { site } from "@/content/site";
import { Link } from "@/i18n/navigation";
import { OpeningHours } from "@/components/ui/OpeningHours";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { ThemeImage } from "@/components/ui/ThemeImage";

// Cache Components forbids reading the clock while prerendering, unless cached.
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

// Ported from partials/footer.php (newsletter and course-links widgets were
// commented out there and are not ported).
export function Footer() {
  const t = useTranslations();
  return (
    <footer
      className="main-footer"
      style={{ backgroundImage: "url(/images/background/bg-1.jpg)" }}
    >
      <div className="auto-container">
        <div className="widgets-section">
          <div className="row clearfix">
            <div className="column col-lg-6 col-md-6">
              <div className="widget about-widget">
                <div className="logo">
                  <Link href="/">
                    <ThemeImage src={site.logo} alt={site.name} />
                  </Link>
                </div>
                <ul className="social-links">
                  <SocialLinks />
                </ul>
              </div>
            </div>
            <div className="column col-lg-6 col-md-6">
              <div className="widget contact-widget">
                <h3 className="widget-title">{t("contact_us")}</h3>
                <div className="widget-content">
                  <ul className="contact-info">
                    <li>
                      <div className="icon">
                        <span className="fas fa-flag"></span>
                      </div>
                      <div className="text">{site.address}</div>
                    </li>
                    <li>
                      <div className="icon">
                        <span className="fas fa-phone-volume"></span>
                      </div>
                      <div className="text">
                        {t("helpline_24_7")} <br />
                        <a href={`tel:${site.phone}`}>{site.phone}</a>
                      </div>
                    </li>
                    <li>
                      <div className="icon">
                        <span className="fas fa-clock"></span>
                      </div>
                      <div className="text">
                        <OpeningHours />
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="auto-container">
          <div className="wrapper-box">
            <div className="copyright">
              <div className="text">
                (c) <CurrentYear /> {site.name}. {t("all_rights_reserved")}
              </div>
            </div>
            <div className="footer-menu">
              <ul>
                <li>
                  <a href="#">{t("sitemap")}</a>
                </li>
                <li>
                  <a href="#">{t("terms_and_conditions")}</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
