import { useTranslations } from 'next-intl';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Shield, BookOpen, Video } from 'lucide-react';

export default function Services() {
  const t = useTranslations();

  const services = [
    {
      title: t('driving_training_facility'),
      icon: <Shield className="h-10 w-10 text-primary" />,
      desc: t('individually_tailored_driving_programs')
    },
    {
      title: t('free_informational_videos_materials'),
      icon: <Video className="h-10 w-10 text-primary" />,
      desc: "Sed perspiciatis unde omnis iste natus error sit voluptatem."
    },
    {
      title: "Online Education",
      icon: <BookOpen className="h-10 w-10 text-primary" />,
      desc: "Sed perspiciatis unde omnis iste natus error sit voluptatem."
    }
  ];

  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">{t('driving_training_facility')}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="text-center border-none shadow-md hover:shadow-lg transition-shadow">
              <CardHeader className="flex justify-center items-center pb-2">
                <div className="p-4 bg-white rounded-full shadow-inner mb-4">
                  {service.icon}
                </div>
                <CardTitle>{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
