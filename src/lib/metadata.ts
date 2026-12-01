import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { site } from "@/content/site";
import { type Locale, routing } from "@/i18n/routing";
import { imageSizes } from "@/content/image-sizes";

const ogImage = "/images/main-slider/image-1.jpg";

const ogLocales: Record<Locale, string> = { fr: "fr_FR", en: "en_US" };

/** hreflang alternates for a path inside [locale] ("" for the home page). */
export function languageAlternates(path = "") {
  return {
    ...Object.fromEntries(routing.locales.map((l) => [l, `/${l}${path}`])),
    "x-default": `/${routing.defaultLocale}${path}`,
  };
}

export async function homeMetadata(locale: Locale): Promise<Metadata> {
  const t = await getTranslations({ locale });
  const title = t("meta_title", { name: site.name });
  const description = t("meta_description", { name: site.name });

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}`,
      languages: languageAlternates(),
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description,
      url: `/${locale}`,
      locale: ogLocales[locale],
      alternateLocale: routing.locales
        .filter((l) => l !== locale)
        .map((l) => ogLocales[l]),
      images: [{ url: ogImage, ...imageSizes[ogImage], alt: site.name }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
