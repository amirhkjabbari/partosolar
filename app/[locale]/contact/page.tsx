import { getDictionary } from '@/lib/i18n/get-dictionary';
import type { Locale } from '@/lib/i18n/config';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { ContactForm } from '@/components/contact/ContactForm';
import { Mail, Phone, MessageCircle, MapPin, Clock } from 'lucide-react';
import type { Metadata } from 'next';
import { getContactData } from '@/lib/data/cms';

interface Props {
  params: { locale: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const dict = await getDictionary(params.locale as Locale);
  return {
    title: `PARTOSOLAR — ${dict.contact.title}`,
    description: dict.contact.subtitle,
  };
}

export default async function ContactPage({ params }: Props) {
  const cms = getContactData();
  const dict = await getDictionary(params.locale as Locale);
  const locale = params.locale as Locale;
  const lang = locale as 'en' | 'fa';

  const contactInfo = [
    {
      icon: Mail,
      label: dict.contact.info.email,
      value: 'contact@partosolar.com',
      href: 'mailto:contact@partosolar.com',
    },
    {
      icon: Phone,
      label: dict.contact.info.phone,
      value: '+98 21 8800 0000',
      href: 'tel:+982188000000',
    },
    {
      icon: MessageCircle,
      label: dict.contact.info.whatsapp,
      value: '+98 912 345 6789',
      href: 'https://wa.me/989123456789',
    },
    {
      icon: MapPin,
      label: dict.contact.info.office,
      value: lang === 'en' ? 'Tehran · Dubai · Shanghai' : 'تهران · دبی · شانگهای',
      href: null,
    },
    {
      icon: Clock,
      label: lang === 'en' ? 'Working Hours' : 'ساعات کاری',
      value: lang === 'en' ? 'Sun–Thu, 9:00–18:00' : 'یکشنبه–پنج‌شنبه، ۹:۰۰–۱۸:۰۰',
      href: null,
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 md:py-32 bg-gradient-to-b from-brand-bg to-brand-bg-alt overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-blue/10 rounded-full blur-3xl" />
        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <SectionTitle
            eyebrow={dict.nav.contact}
            title={dict.contact.title}
            subtitle={dict.contact.subtitle}
          />
        </div>
      </section>

      {/* Contact Section */}
      <section className="relative py-24 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <div className="p-8 md:p-10 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/5">
                <h3 className="text-2xl font-bold text-white mb-6">
                  {dict.contact.form.submit}
                </h3>
                <ContactForm />
              </div>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2">
              <div className="sticky top-28 space-y-4">
                <h3 className="text-2xl font-bold text-white mb-6">
                  {dict.contact.info.title}
                </h3>
                {contactInfo.map((info, i) => (
                  <div
                    key={i}
                    className="group p-5 rounded-xl bg-gradient-to-br from-white/5 to-transparent border border-white/5 hover:border-brand-gold/40 transition-all"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-brand-gold/10 border border-brand-gold/30 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                        <info.icon className="w-5 h-5 text-brand-gold" strokeWidth={1.8} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs uppercase tracking-wider text-brand-gray/50 mb-1">
                          {info.label}
                        </div>
                        {info.href ? (
                          <a
                            href={info.href}
                            target={info.href.startsWith('http') ? '_blank' : undefined}
                            rel="noopener noreferrer"
                            className="text-sm font-semibold text-white hover:text-brand-gold transition-colors break-all"
                            dir={info.value.includes('+') ? 'ltr' : undefined}
                          >
                            {info.value}
                          </a>
                        ) : (
                          <div className="text-sm font-semibold text-white">{info.value}</div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                {/* Office locations */}
                <div className="mt-8 p-5 rounded-xl bg-gradient-to-br from-brand-gold/5 to-transparent border border-brand-gold/20">
                  <h4 className="text-sm font-bold text-brand-gold uppercase tracking-wider mb-3">
                    {lang === 'en' ? 'Global Presence' : 'حضور جهانی'}
                  </h4>
                  <ul className="space-y-2 text-sm text-brand-gray/70">
                    <li>🇮🇷 {lang === 'en' ? 'Tehran, Iran (Headquarters)' : 'تهران، ایران (دفتر مرکزی)'}</li>
                    <li>🇦🇪 {lang === 'en' ? 'Dubai, UAE (Middle East)' : 'دبی، امارات (خاورمیانه)'}</li>
                    <li>🇨🇳 {lang === 'en' ? 'Shanghai, China (Asia Pacific)' : 'شانگهای، چین (آسیا و اقیانوسیه)'}</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map / Location visual */}
      <section className="relative py-24 bg-gradient-to-br from-brand-bg-alt to-brand-bg">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 text-center">
            {lang === 'en' ? 'Serving Clients Worldwide' : 'ارائه خدمت به مشتریان در سراسر جهان'}
          </h3>
          <p className="text-brand-gray/70 mb-10 max-w-2xl mx-auto text-center">
            {lang === 'en'
              ? 'From the Middle East to Asia Pacific, our engineering teams deliver solar solutions across borders.'
              : 'تیم‌های مهندسی ما از خاورمیانه تا آسیا-اقیانوسیه راه‌حل‌های خورشیدی ارائه می‌دهند.'}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 justify-items-center max-w-6xl mx-auto">
            {cms.offices.map((office: any, i: number) => (
              <div
                key={i}
                className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/5 hover:border-brand-gold/40 transition-all"
              >
                <div className="text-5xl mb-4">{office.flag}</div>
                <h4 className="text-xl font-bold text-white mb-2">{office.city[lang]}</h4>
                <p className="text-sm text-brand-gray/60">{office.role[lang]}</p>
                {office.address && office.address[lang] && (
                  <p className="text-xs text-brand-gray/50 mb-3">{office.address[lang]}</p>
                )}
                {office.phone && (
                  <a dir="ltr" href={'tel:' + office.phone.replace(/\s/g, '')} className="flex items-center gap-2 text-xs text-brand-gray/60 hover:text-brand-gold transition-colors mb-1"><span>📞</span><span>{office.phone}</span></a>
                )}
                {office.whatsapp && (
                  <a dir="ltr" href={'https://wa.me/' + office.whatsapp.replace(/[^0-9]/g, '')} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs text-brand-gray/60 hover:text-green-400 transition-colors mb-1"><span>💬</span><span>{office.whatsapp}</span></a>
                )}
                {office.email && (
                  <a dir="ltr" href={'mailto:' + office.email} className="flex items-center gap-2 text-xs text-brand-gray/60 hover:text-brand-gold transition-colors mb-1"><span>✉️</span><span>{office.email}</span></a>
                )}
                {office.working_hours && (
                  <p className="text-xs text-brand-gray/50 mt-3 pt-3 border-t border-white/5">{office.working_hours}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}