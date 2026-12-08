import { getDictionary } from '@/lib/i18n/get-dictionary';
import type { Locale } from '@/lib/i18n/config';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Button } from '@/components/ui/Button';
import { Zap, Cpu, Battery, Plug, LayoutGrid, ArrowRight, Shield, Globe, Award } from 'lucide-react';
import type { Metadata } from 'next';

interface Props {
  params: { locale: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const dict = await getDictionary(params.locale as Locale);
  return {
    title: `PARTOSOLAR — ${dict.about.title}`,
    description: dict.about.subtitle,
  };
}

export default async function AboutPage({ params }: Props) {
  const dict = await getDictionary(params.locale as Locale);
  const locale = params.locale as Locale;

  const capabilities = [
    { icon: Globe, title: dict.about.capabilities.items[0] },
    { icon: Shield, title: dict.about.capabilities.items[1] },
    { icon: Zap, title: dict.about.capabilities.items[2] },
    { icon: Cpu, title: dict.about.capabilities.items[3] },
    { icon: LayoutGrid, title: dict.about.capabilities.items[4] },
    { icon: Plug, title: dict.about.capabilities.items[5] },
    { icon: Battery, title: dict.about.capabilities.items[6] },
  ];

  const stats = [
    { v: '500+', l: dict.about.stats.capacity },
    { v: '40+', l: dict.about.stats.projects },
    { v: '15+', l: dict.about.stats.countries },
    { v: '20+', l: dict.about.stats.experience },
  ];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 md:py-32 bg-gradient-to-b from-brand-bg to-brand-bg-alt overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl" />
        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <SectionTitle
            eyebrow={dict.about.capabilities.title}
            title={dict.about.title}
            subtitle={dict.about.subtitle}
          />
        </div>
      </section>

      {/* Capabilities */}
      <section className="relative py-24 bg-brand-bg">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap, i) => (
              <div
                key={i}
                className="group p-6 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/5 hover:border-brand-gold/40 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-gold/10 border border-brand-gold/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <cap.icon className="w-6 h-6 text-brand-gold" strokeWidth={1.8} />
                </div>
                <p className="text-sm text-brand-gray/80 leading-relaxed">{cap.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative py-24 bg-gradient-to-br from-brand-bg-alt to-brand-bg">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-5xl md:text-6xl font-black text-gradient-gold mb-2">{s.v}</div>
                <div className="text-sm text-brand-gray/60 uppercase tracking-wider">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 bg-brand-bg">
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