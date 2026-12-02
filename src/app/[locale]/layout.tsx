import type { Metadata } from "next";
import { Barlow } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { ScrollToTop } from "@/components/client/ScrollToTop";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { site } from "@/content/site";
import { routing } from "@/i18n/routing";
import { siteUrl } from "@/lib/site-url";
import "@/styles/theme.css";
import "../globals.css";

// Referenced by style.css as var(--font-barlow).
const barlow = Barlow({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-barlow",
});

// Shared defaults; pages add their own title, description and alternates.
export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: site.name,
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html lang={locale} className={barlow.variable}>
      <body>
        <NextIntlClientProvider>
          <div className="page-wrapper">
            <Header />
            {children}
            <Footer />
          </div>
          <ScrollToTop />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
