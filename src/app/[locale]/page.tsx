import type { Metadata } from "next";
import { use } from "react";
import { setRequestLocale } from "next-intl/server";
import { About } from "@/components/sections/About";
import { Banner } from "@/components/sections/Banner";
import { Courses } from "@/components/sections/Courses";
import { DrivingInfo } from "@/components/sections/DrivingInfo";
import { FeatureBanner } from "@/components/sections/FeatureBanner";
import { FunFacts } from "@/components/sections/FunFacts";
import { InfoForm } from "@/components/sections/InfoForm";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { WorkingProcess } from "@/components/sections/WorkingProcess";
import type { Locale } from "@/i18n/routing";
import { homeMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  return homeMetadata(locale as Locale);
}

// Same section order as index.php (Header and Footer live in the layout).
export default function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);

  return (
    <>
      <Banner />
      <Services />
      <About />
      <Courses />
      <FeatureBanner />
      <DrivingInfo />
      <FunFacts />
      <InfoForm />
      <WorkingProcess />
      <Testimonials />
    </>
  );
}
