import { useTranslations } from 'next-intl';
import ContactForm from '@/components/ContactForm';
import { informations } from '@/constants/informations';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactPage() {
  const t = useTranslations();

  return (
    <div className="pt-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('contact')}</h1>
          <p className="text-muted-foreground">{t('contact_us')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="flex flex-col items-center p-8 bg-slate-50 rounded-xl text-center">
            <div className="bg-primary/10 p-4 rounded-full mb-6">
              <MapPin className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-bold text-xl mb-2">Location</h3>
            <p className="text-muted-foreground">{informations.location}</p>
          </div>

          <div className="flex flex-col items-center p-8 bg-slate-50 rounded-xl text-center">
            <div className="bg-primary/10 p-4 rounded-full mb-6">
              <Phone className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-bold text-xl mb-2">Phone</h3>
            <p className="text-muted-foreground">{informations.phoneNumber}</p>
          </div>

          <div className="flex flex-col items-center p-8 bg-slate-50 rounded-xl text-center">
            <div className="bg-primary/10 p-4 rounded-full mb-6">
              <Mail className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-bold text-xl mb-2">Email</h3>
            <p className="text-muted-foreground">{informations.email}</p>
          </div>
        </div>
      </div>
      <ContactForm />
    </div>
  );
}
