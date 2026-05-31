import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

export default function Hero() {
  const t = useTranslations();

  return (
    <section className="relative h-[600px] flex items-center justify-center overflow-hidden bg-slate-900">
      <div className="absolute inset-0 z-0 opacity-40">
        <Image
          src="/images/main-slider/image-1.jpg"
          alt="Driving"
          fill
          className="object-cover"
          priority
        />
      </div>
      <div className="container relative z-10 mx-auto px-4 text-center">
        <h4 className="text-primary font-bold uppercase tracking-wider mb-4">
          {t('learn_to_drive_safely')}
        </h4>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 max-w-4xl mx-auto">
          {t('helping_you_to_make_yourself_an_expert_driver')}
        </h1>
        <div className="flex flex-wrap justify-center gap-4">
          <Button size="lg" className="px-8">
            {t('get_enrolled')}
          </Button>
          <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20 px-8">
            {t('learn_more')}
          </Button>
        </div>
      </div>
    </section>
  );
}
