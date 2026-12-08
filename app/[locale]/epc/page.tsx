import { getDictionary } from '@/lib/i18n/get-dictionary';
import type { Locale } from '@/lib/i18n/config';
import { EPCScrollController } from '@/components/3d/EPCScrollController';
import { EPCTimeline } from '@/components/epc/EPCTimeline';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Shield, Clock, Award, Users } from 'lucide-react';
import type { Metadata } from 'next';

interface Props {
  params: { locale: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const dict = await getDictionary(params.locale as Locale);
  return {
    title: `PARTOSOLAR — ${dict.epc.title}`,
    description: dict.epc.subtitle,
  };
}

export default async function EPCPage({ params }: Props) {
  const dict = await getDictionary(params.locale as Locale);
  const locale = params.locale as Locale;

  const advantages = [
    { icon: Shield, title: 'Quality Assurance', desc: 'Tier-1 equipment and international standards compliance.' },
    { icon: Clock, title: 'On-Time Delivery', desc: 'Proven project management with strict milestone tracking.' },
    { icon: Award, title: 'Certified Team', desc: 'Licensed engineers with 20+ years of combined experience.' },
    { icon: Users, title: 'End-to-End Support', desc: 'From feasibility study to 25-year O&M services.' },
  ];

  return (
    <div className="pt-20">
      {/* 3D Scroll Experience */}
      <EPCScrollController />

      {/* Timeline Section */}
      <section className="relative py-24 md:py-32 bg-gradient-to-b from-brand-bg to-brand-bg-alt">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle
            eyebrow={dict.epc.title}
            title={dict.epc.title}
            subtitle={dict.epc.subtitle}
          />
          <EPCTimeline />
        </div>
      </section>

      {/* Advantages */}
      <section className="relative py-24 bg-brand-bg">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {advantages.map((a, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/5 hover:border-brand-gold/40 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-gold/10 border border-brand-gold/30 flex items-center justify-center mb-4">
                  <a.icon className="w-6 h-6 text-brand-gold" strokeWidth={1.8} />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{a.title}</h3>
                <p className="text-sm text-brand-gray/70 leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 bg-gradient-to-br from-brand-bg-alt to-brand-bg">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
            {dict.contact.title}
          </h2>
          <p className="text-brand-gray/70 mb-10 max-w-2xl mx-auto">
            {dict.contact.subtitle}
          </p>
          <Button href={`/${locale}/contact`} size="lg">
            {dict.epc.cta}
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </section>
    </div>
  );
}