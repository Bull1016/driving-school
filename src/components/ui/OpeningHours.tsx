import { useTranslations } from "next-intl";
import { site } from "@/content/site";

export function OpeningHours() {
  const t = useTranslations();
  const { from, to, opens, closes } = site.openingHours;
  return t("opening_hours", { from: t(from), to: t(to), opens, closes });
}
