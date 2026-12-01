import { useTranslations } from "next-intl";
import type { MessageKey } from "@/content/site";
import type { ImageSrc } from "@/content/image-sizes";
import { ThemeImage } from "@/components/ui/ThemeImage";

const services: { titleKey: MessageKey; icon: ImageSrc; active?: boolean }[] = [
  { titleKey: "learn_to_drive_safely", icon: "/images/icons/icon-3.png" },
  {
    titleKey: "free_informational_videos_materials",
    icon: "/images/icons/icon-5.png",
    active: true,
  },
  { titleKey: "driving_training_facility", icon: "/images/icons/icon-4.png" },
];

// Ported from partials/services.php.
export function Services() {
  const t = useTranslations();
  return (
    <section className="services-section">
      <div className="auto-container">
        <div className="row no-gutters">
          {services.map(({ titleKey, icon, active }) => (
            <div key={titleKey} className="service-block-one col-lg-4 col-md-6">
              <div className={active ? "inner-box active" : "inner-box"}>
                <div className="icon">
                  <ThemeImage src={icon} alt="" />
                  <div className="hover-icon">
                    <ThemeImage src={icon} alt="" />
                  </div>
                </div>
                <div className="lower-content">
                  <h4>{t(titleKey)}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
