import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";

// Temporary i18n smoke page; replaced by the real sections in Phase 3.
export default function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);
  const t = useTranslations();

  return (
    <main>
      <h1>{t("helping_you_to_make_yourself_an_expert_driver")}</h1>
      <p>{t.rich("our_courses_text", { br: () => <br /> })}</p>
    </main>
  );
}
