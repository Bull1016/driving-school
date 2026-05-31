import { useTranslations } from 'next-intl';
import { informations } from '@/constants/informations';
import { Link } from '@/i18n/routing';

export default function Footer() {
  const t = useTranslations();

  return (
    <footer className="bg-slate-900 text-slate-200">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-white">{informations.name}</h3>
            <p className="text-sm text-slate-400">
              {t('we_are_an_experienced_school')}
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-white">{t('contact_us')}</h4>
            <ul className="space-y-2 text-sm">
              <li>{informations.location}</li>
              <li>{informations.email}</li>
              <li>{informations.phoneNumber}</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-white">Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/">{t('home')}</Link></li>
              <li><Link href="/contact">{t('contact')}</Link></li>
              <li>{t('terms_and_conditions')}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-sm">
          <p>© {new Date().getFullYear()} {informations.name}. {t('all_rights_reserved')}</p>
        </div>
      </div>
    </footer>
  );
}
