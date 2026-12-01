import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

// Replaces 404.php (whose text was untranslated template HTML); same theme
// classes, rendered inside the locale layout.
export default function NotFound() {
  const t = useTranslations();
  return (
    <section className="error-section">
      <div className="auto-container">
        <div className="content">
          <h1>404</h1>
          <h2>{t("not_found_title")}</h2>
          <div className="text">{t("not_found_text")}</div>
          <Link href="/" className="theme-btn btn-style-one">
            <span>{t("not_found_back_home")}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
