import { useTranslations } from 'next-intl';
import { informations } from '@/constants/informations';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function FunFacts() {
  const t = useTranslations();

  const stats = [
    { label: t('passing_rate'), value: informations.funfacts.passing_rate, suffix: '%' },
    { label: t('happy_customers'), value: informations.funfacts.happy_customers, suffix: '+' },
    { label: t('instructors_experience'), value: informations.funfacts.instructors_experience, suffix: ` ${t('years')}` },
  ];

  return (
    <section className="py-16 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-5xl font-extrabold mb-2">{stat.value}{stat.suffix}</div>
              <div className="text-lg opacity-90">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
