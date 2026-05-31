import { useTranslations } from 'next-intl';
import { informations } from '@/constants/informations';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';

export default function Testimonials() {
  const t = useTranslations();

  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h4 className="text-primary font-bold mb-2 uppercase tracking-tight">{t('customer_testimonials')}</h4>
          <h2 className="text-3xl md:text-4xl font-bold">{t('what_our_clients_are_saying')}</h2>
        </div>

        <Carousel className="max-w-4xl mx-auto">
          <CarouselContent>
            {informations.testimonials.map((testi, index) => (
              <CarouselItem key={index}>
                <Card className="border-none bg-transparent shadow-none">
                  <CardContent className="flex flex-col items-center p-6 text-center">
                    <div className="flex mb-4">
                      {Array.from({ length: testi.rating }).map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="text-lg md:text-xl italic mb-8 text-slate-700">
                      "{testi.description.replace(/<br>/g, ' ')}"
                    </p>
                    <Avatar className="w-20 h-20 mb-4 border-4 border-white shadow-md">
                      <AvatarImage src={testi.image} alt={testi.name} />
                      <AvatarFallback>{testi.name[0]}</AvatarFallback>
                    </Avatar>
                    <h5 className="font-bold text-lg">{testi.name}</h5>
                    <span className="text-muted-foreground text-sm">{testi.location}</span>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="hidden md:block">
            <CarouselPrevious />
            <CarouselNext />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
