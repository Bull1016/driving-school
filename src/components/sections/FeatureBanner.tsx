import { useTranslations } from "next-intl";
import { site } from "@/content/site";

// Ported from partials/feature-banner.php.
export function FeatureBanner() {
  const t = useTranslations();
  return (
    <section className="feature-banner-section">
      <div className="auto-container">
        <div
          className="outer-box"
          style={{ backgroundImage: "url(/images/background/bg-3.jpg)" }}
        >
          <h2>
            {t("helps_clients_to_pass_test", { name: site.name })} <br />{" "}
            {t("earn_a_license_on_the_first_try")}
          </h2>
        </div>
      </div>
    </section>
  );
}
