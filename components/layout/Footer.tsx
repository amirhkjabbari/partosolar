import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { Sun, Mail, Phone, MapPin } from 'lucide-react';
import { isRTL } from '@/lib/i18n/config';

export function Footer() {
  const t = useTranslations('footer');
  const tn = useTranslations('nav');
  const locale = useLocale();
  const rtl = isRTL(locale as any);

  return (
    <footer className="relative z-10 border-t border-white/5 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className={`grid grid-cols-1 md:grid-cols-4 gap-10 ${rtl ? 'md:grid-flow-dense' : ''}`}>
          {/* Brand */}
          <div className="md:col-span-1">
            <div className={`flex items-center gap-2 mb-4 ${rtl ? 'flex-row-reverse' : ''}`}>
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand-gold to-brand-blue flex items-center justify-center">
                <Sun className="w-5 h-5 text-brand-bg" strokeWidth={2.5} />
              </div>
              <span className={`text-lg font-extrabold text-white ${rtl ? 'flex-row-reverse' : ''}`}>
                PARTO<span className="text-gradient-gold">SOLAR</span>
              </span>
            </div>
            <p className={`text-sm text-brand-gray/60 leading-relaxed ${rtl ? 'text-right' : ''}`}>
              {t('tagline')}
            </p>
          </div>

          {/* Company */}
          <div className={rtl ? 'text-right' : ''}>
            <h4 className="text-xs font-bold uppercase tracking-widest text-brand-gold mb-4">
              {t('sections.company')}
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link href={`/${locale}/about`} className="text-brand-gray/70 hover:text-white transition-colors">{tn('about')}</Link></li>
              <li><Link href={`/${locale}/epc`} className="text-brand-gray/70 hover:text-white transition-colors">{tn('epc')}</Link></li>
              <li><Link href={`/${locale}/projects`} className="text-brand-gray/70 hover:text-white transition-colors">{tn('projects')}</Link></li>
            </ul>
          </div>

          {/* Solutions */}
          <div className={rtl ? 'text-right' : ''}>
            <h4 className="text-xs font-bold uppercase tracking-widest text-brand-gold mb-4">
              {t('sections.solutions')}
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link href={`/${locale}/products`} className="text-brand-gray/70 hover:text-white transition-colors">{tn('products')}</Link></li>
              <li><Link href={`/${locale}/products?cat=panels`} className="text-brand-gray/70 hover:text-white transition-colors">Solar Panels</Link></li>
              <li><Link href={`/${locale}/products?cat=inverters`} className="text-brand-gray/70 hover:text-white transition-colors">Inverters</Link></li>
              <li><Link href={`/${locale}/products?cat=storage`} className="text-brand-gray/70 hover:text-white transition-colors">Battery Storage</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className={rtl ? 'text-right' : ''}>
            <h4 className="text-xs font-bold uppercase tracking-widest text-brand-gold mb-4">
              {t('sections.contact')}
            </h4>
            <ul className="space-y-3 text-sm">
              <li className={`flex items-start gap-2 text-brand-gray/70 ${rtl ? 'flex-row-reverse' : ''}`}>
                <Mail className="w-4 h-4 mt-0.5 text-brand-blue flex-shrink-0" />
                <span>Technical@partosolar.com</span>
              </li>
              <li className={`flex items-start gap-2 text-brand-gray/70 ${rtl ? 'flex-row-reverse' : ''}`}>
                <Phone className="w-4 h-4 mt-0.5 text-brand-blue flex-shrink-0" />
                <span dir="ltr">+98 912 736 8463</span>
              </li>
              <li className={`flex items-start gap-2 text-brand-gray/70 ${rtl ? 'flex-row-reverse' : ''}`}>
                <MapPin className="w-4 h-4 mt-0.5 text-brand-blue flex-shrink-0" />
                <span>Tehran · Yiwu · Shanghai</span>
              </li>
            </ul>
          </div>
        </div>

        <div className={`mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-3 ${rtl ? 'md:flex-row-reverse' : ''}`}>
          <p className="text-xs text-brand-gray/50">{t('copyright')}</p>
          <p className="text-xs text-brand-gray/40">
            Engineering Energy. Building the Future.
          </p>
        </div>
      </div>
    </footer>
  );
}
