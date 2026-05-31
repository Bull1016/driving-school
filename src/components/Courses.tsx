import { useTranslations } from 'next-intl';
import { informations } from '@/constants/informations';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { Link } from '@/i18n/routing';

export default function Courses() {
  const t = useTranslations();

  return (
    <section id="courses" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('our_educational_driving_courses')}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto" dangerouslySetInnerHTML={{ __html: t('our_courses_text') }} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {informations.courses.map((course, index) => (
            <Card key={index} className="overflow-hidden group">
              <div className="relative h-64">
                <Image
                  src={course.image}
                  alt={course.titleKey ? t(course.titleKey) : (course.title || '')}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <Badge className="absolute top-4 right-4 bg-primary text-white text-lg font-bold py-2 px-4">
                  {course.price}
                </Badge>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">
                  {course.titleKey ? t(course.titleKey) : course.title}
                </h3>
                <p className="text-muted-foreground mb-4 text-sm">
                  {course.descriptionKey ? t(course.descriptionKey) : course.description}
                </p>
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden">
                    <Image src={course.instructorImage} alt={course.instructor} fill className="object-cover" />
                  </div>
                  <span className="text-sm font-medium">{t('instructor')}: {course.instructor}</span>
                </div>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Link href={course.link} className="text-primary font-bold hover:underline">
                  {t('learn_more')} →
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
