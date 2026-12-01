import { useTranslations } from "next-intl";
import { BannerSlider } from "@/components/client/BannerSlider";

// Ported from partials/banner.php.
export function Banner() {
  const t = useTranslations();
  return (
    <section className="banner-section">
      <BannerSlider
        slides={[
          {
            image: "/images/main-slider/image-1.jpg",
            boxClassName: "justify-content-center",
            innerClassName: "text-center",
            heading: t("helping_you_to_make_yourself_an_expert_driver"),
          },
          {
            image: "/images/main-slider/image-2.jpg",
            heading: t("individually_tailored_driving_programs"),
          },
        ]}
      />
    </section>
  );
}
