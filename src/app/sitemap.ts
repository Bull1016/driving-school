import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { languageAlternates } from "@/lib/metadata";
import { siteUrl } from "@/lib/site-url";

const absolute = (path: string) => new URL(path, siteUrl).href;

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    Object.entries(languageAlternates()).map(([lang, path]) => [
      lang,
      absolute(path),
    ]),
  );
  return routing.locales.map((locale) => ({
    url: absolute(`/${locale}`),
    changeFrequency: "monthly",
    priority: 1,
    alternates: { languages },
  }));
}
