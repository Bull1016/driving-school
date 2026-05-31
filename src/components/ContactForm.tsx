import { useTranslations } from 'next-intl';
import { informations } from '@/constants/informations';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

export default function ContactForm() {
  const t = useTranslations();

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h4 className="text-primary font-bold mb-2 uppercase">{t('enroll_in_a_lesson')}</h4>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">{t('book_your_lessons')}</h2>
            <p className="text-muted-foreground mb-8">
              {t('get_appointment_with_qualified_instructors')}
            </p>
            <div className="space-y-4">
                <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                        <span className="text-primary font-bold">✓</span>
                    </div>
                    <span>{t('lessons_courses')}</span>
                </div>
                <div className="items-center gap-4 flex">
                    <div className="bg-primary/10 p-3 rounded-full">
                        <span className="text-primary font-bold">✓</span>
                    </div>
                    <span>{t('special_weekend_classes')}</span>
                </div>
                <div className="items-center gap-4 flex">
                    <div className="bg-primary/10 p-3 rounded-full">
                        <span className="text-primary font-bold">✓</span>
                    </div>
                    <span>{t('road_test_preparation')}</span>
                </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-xl border border-slate-100">
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="first_name">{t('first_name')}</Label>
                  <Input id="first_name" placeholder={t('first_name')} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="last_name">{t('last_name')}</Label>
                  <Input id="last_name" placeholder={t('last_name')} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">{t('email')}</Label>
                  <Input id="email" type="email" placeholder={t('email')} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">{t('phone')}</Label>
                  <Input id="phone" placeholder={t('phone')} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="course">{t('course_youre_interested_in')}</Label>
                <Input id="course" placeholder={t('course_youre_interested_in')} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">{t('massage')}</Label>
                <Textarea id="message" placeholder={t('massage')} rows={4} />
              </div>
              <Button type="submit" className="w-full py-6 text-lg">
                {t('get_enrolled')}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
