import { useTranslations } from "next-intl";
import { funFacts } from "@/content/site";
import { ThemeImage } from "@/components/ui/ThemeImage";

// Ported from partials/funfacts.php. Counters show their final value until
// the animated CountUp arrives in Phase 4 (also better without JS).
export function FunFacts() {
  const t = useTranslations();
  return (
    <section className="funfacts-section">
      <div className="auto-container">
        <div className="row">
          {funFacts.map(({ labelKey, value, suffix, icon }) => (
            <div key={labelKey} className="column counter-column col-lg-4 col-md-6">
              <div className="inner wow fadeInLeft">
                <div className="icon-outer">
                  <div className="icon">
                    <ThemeImage src={icon} alt="" />
                  </div>
                  <div className="hover-icon">
                    <ThemeImage src={icon} alt="" />
                  </div>
                </div>
                <div className="content">
                  <div className="count-outer count-box">
                    <span className="count-text">{value}</span>
                    <span>{"key" in suffix ? t(suffix.key) : suffix.text}</span>
                  </div>
                  <div className="text">{t(labelKey)}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
