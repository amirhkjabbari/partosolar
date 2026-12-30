'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';

export function Footer() {
  const params = useParams();
  const locale = (params?.locale as string) || 'en';
  const [f, setF] = useState<any>(null);
  const rtl = locale === 'fa';
  const lang = locale === 'fa' ? 'fa' : 'en';

  useEffect(() => {
    const q = encodeURIComponent('*[_type == "contact"][0]');
    fetch('https://kokl0hfk.api.sanity.io/v2024-01-01/data/query/production?query=' + q, { cache: 'no-store' })
      .then((r) => r.json())
      .then((j) => setF(j.result))
      .catch(() => {});
  }, []);

  const tagline = (lang === 'fa' ? f?.footer_tagline_fa : f?.footer_tagline_en)
    || (lang === 'fa' ? 'پارتوسولار - مهندسی انرژی، ساختن آینده' : 'PartoSolar - Engineering Energy, Building the Future');
  const email = f?.footer_email || 'Technical@partosolar.com';
  const phone = f?.footer_phone || '+98 912 736 8463';
  const address = f?.footer_address || 'Tehran · Yiwu · Shanghai';
  const copyright = (lang === 'fa' ? f?.footer_copyright_fa : f?.footer_copyright_en)
    || (lang === 'fa' ? '© ۲۰۲۶ پارتوسولار. تمامی حقوق محفوظ است.' : '© 2026 PartoSolar. All rights reserved.');
  const slogan = (lang === 'fa' ? f?.footer_slogan_fa : f?.footer_slogan_en)
    || (lang === 'fa' ? 'مهندسی انرژی، ساختن آینده.' : 'Engineering Energy, Building the Future.');

  return (
    <footer className="relative z-10 border-t border-white/5 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className={`grid grid-cols-1 md:grid-cols-4 gap-10 ${rtl ? 'md:grid-flow-dense' : ''}`}>
          <div className="md:col-span-1">
            <div className={`flex items-center gap-2 mb-4 ${rtl ? 'flex-row-reverse' : ''}`}>
              <img src="/logo.png" alt="PartoSolar" className="h-16 w-auto object-contain" />
            </div>
            <p className={`text-sm text-brand-gray/60 leading-relaxed ${rtl ? 'text-right' : ''}`}>
              {tagline}
            </p>
          </div>

          <div className={rtl ? 'text-right' : ''}>
            <h4 className="text-xs font-bold uppercase tracking-widest text-brand-gold mb-4">
              {lang === 'fa' ? 'شرکت' : 'Company'}
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link href={`/${locale}/about`} className="text-brand-gray/70 hover:text-white transition-colors">{lang === 'fa' ? 'درباره ما' : 'About Us'}</Link></li>
              <li><Link href={`/${locale}/epc`} className="text-brand-gray/70 hover:text-white transition-colors">EPC</Link></li>
              <li><Link href={`/${locale}/projects`} className="text-brand-gray/70 hover:text-white transition-colors">{lang === 'fa' ? 'پروژه‌ها' : 'Projects'}</Link></li>
            </ul>
          </div>

          <div className={rtl ? 'text-right' : ''}>
            <h4 className="text-xs font-bold uppercase tracking-widest text-brand-gold mb-4">
              {lang === 'fa' ? 'راهکارها' : 'Solutions'}
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link href={`/${locale}/products`} className="text-brand-gray/70 hover:text-white transition-colors">{lang === 'fa' ? 'محصولات' : 'Products'}</Link></li>
              <li><Link href={`/${locale}/products?cat=panels`} className="text-brand-gray/70 hover:text-white transition-colors">Solar Panels</Link></li>
              <li><Link href={`/${locale}/products?cat=inverters`} className="text-brand-gray/70 hover:text-white transition-colors">Inverters</Link></li>
              <li><Link href={`/${locale}/products?cat=storage`} className="text-brand-gray/70 hover:text-white transition-colors">Battery Storage</Link></li>
            </ul>
          </div>

          <div className={rtl ? 'text-right' : ''}>
            <h4 className="text-xs font-bold uppercase tracking-widest text-brand-gold mb-4">
              {lang === 'fa' ? 'تماس' : 'Contact'}
            </h4>
            <ul className="space-y-3 text-sm">
              <li className={`flex items-start gap-2 text-brand-gray/70 ${rtl ? 'flex-row-reverse' : ''}`}>
                <Mail className="w-4 h-4 mt-0.5 text-brand-blue flex-shrink-0" />
                <span dir="ltr">{email}</span>
              </li>
              <li className={`flex items-start gap-2 text-brand-gray/70 ${rtl ? 'flex-row-reverse' : ''}`}>
                <Phone className="w-4 h-4 mt-0.5 text-brand-blue flex-shrink-0" />
                <span dir="ltr">{phone}</span>
              </li>
              <li className={`flex items-start gap-2 text-brand-gray/70 ${rtl ? 'flex-row-reverse' : ''}`}>
                <MapPin className="w-4 h-4 mt-0.5 text-brand-blue flex-shrink-0" />
                <span>{address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className={`mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-3 ${rtl ? 'md:flex-row-reverse' : ''}`}>
          <p className="text-xs text-brand-gray/50">{copyright}</p>
          <p className="text-xs text-brand-gray/40">{slogan}</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
