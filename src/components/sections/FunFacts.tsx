import { useTranslations } from "next-intl";
import { funFacts } from "@/content/site";
import { CountUp } from "@/components/client/CountUp";
import { Reveal } from "@/components/client/Reveal";
import { ThemeImage } from "@/components/ui/ThemeImage";

// Ported from partials/funfacts.php.
export function FunFacts() {
  const t = useTranslations();
  return (
    <section className="funfacts-section">
      <div className="auto-container">
        <div className="row">
          {funFacts.map(({ labelKey, value, suffix, icon }) => (
            <div
              key={labelKey}
              className="column counter-column col-lg-4 col-md-6"
            >
              <Reveal className="inner" animation="fadeInLeft">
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
                    <CountUp className="count-text" value={value} />
                    <span>{"key" in suffix ? t(suffix.key) : suffix.text}</span>
                  </div>
                  <div className="text">{t(labelKey)}</div>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
