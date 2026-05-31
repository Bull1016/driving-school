import { useTranslations } from 'next-intl';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Courses from '@/components/Courses';
import Testimonials from '@/components/Testimonials';
import ContactForm from '@/components/ContactForm';
import FunFacts from '@/components/FunFacts';

export default function HomePage() {
  const t = useTranslations();

  return (
    <>
      <Hero />
      <Services />
      <FunFacts />
      <Courses />
      <Testimonials />
      <ContactForm />
    </>
  );
}
