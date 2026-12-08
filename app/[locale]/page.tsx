import { getDictionary } from '@/lib/i18n/get-dictionary';
import type { Locale } from '@/lib/i18n/config';
import { HeroSection } from '@/components/hero/HeroSection';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import Link from 'next/link';
import { ArrowRight, Zap, Cpu, Battery, Shield, Globe, Award } from 'lucide-react';
import type { Metadata } from 'next';

interface Props {
  params: { locale: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return {
    title: 'PARTOSOLAR — POWERING TOMORROW',
    description: 'International solar energy technology and EPC company.',
  };
}

export default async function HomePage({ params }: Props) {
  const dict = await getDictionary(params.locale as Locale);
  const locale = params.locale as Locale;

  return (
    <div>
      <HeroSection />

      {/* Products Highlights */}
      <AnimatedSection direction="up">
        <section style={{ background: '#071426', padding: '100px 24px' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <span style={{ width: '32px', height: '1px', background: '#F5B82E' }} />
                <span style={{ fontSize: '12px', fontWeight: 'bold', letterSpacing: '0.3em', color: '#F5B82E', textTransform: 'uppercase' }}>
                  {dict.products.title}
                </span>
                <span style={{ width: '32px', height: '1px', background: '#F5B82E' }} />
              </div>
              <h2 style={{ fontSize: '48px', fontWeight: '900', color: 'white', marginBottom: '16px' }}>
                {dict.products.title}
              </h2>
              <p style={{ fontSize: '18px', color: 'rgba(220,229,239,0.7)', maxWidth: '700px', margin: '0 auto' }}>
                {dict.products.subtitle}
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
              {[
                { Icon: Zap, title: dict.products.categories.panels, desc: 'Tier-1 monocrystalline, TOPCon, and bifacial modules.' },
                { Icon: Cpu, title: dict.products.categories.inverters, desc: 'String, central, and hybrid inverter solutions.' },
                { Icon: Battery, title: dict.products.categories.storage, desc: 'LiFePO4 racks and containerized BESS.' },
              ].map((item, i) => (
                <AnimatedSection key={i} direction="up" delay={i * 0.15}>
                  <div
                    className="hover-lift"
                    style={{
                      padding: '32px',
                      borderRadius: '16px',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.05)',
                    }}
                  >
                    <div style={{ width: '56px', height: '56px', borderRadius: '12px', background: 'rgba(245,184,46,0.1)', border: '1px solid rgba(245,184,46,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                      <item.Icon style={{ width: '28px', height: '28px', color: '#F5B82E' }} strokeWidth={1.8} />
                    </div>
                    <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: 'white', marginBottom: '12px' }}>{item.title}</h3>
                    <p style={{ fontSize: '14px', color: 'rgba(220,229,239,0.7)', lineHeight: '1.6' }}>{item.desc}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: '48px' }}>
              <Link href={`/${locale}/products`} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '16px 32px', fontSize: '14px', fontWeight: 'bold', color: '#071426', background: '#F5B82E', borderRadius: '9999px', textDecoration: 'none' }}>
                {dict.products.viewDetails}
                <ArrowRight style={{ width: '16px', height: '16px' }} />
              </Link>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Stats */}
      <AnimatedSection direction="scale">
        <section style={{ background: '#0C2038', padding: '100px 24px' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '32px', textAlign: 'center' }}>
              {[
                { v: '500+', l: dict.about.stats.capacity },
                { v: '40+', l: dict.about.stats.projects },
                { v: '15+', l: dict.about.stats.countries },
                { v: '20+', l: dict.about.stats.experience },
              ].map((s, i) => (
                <AnimatedSection key={i} direction="scale" delay={i * 0.1}>
                  <div>
                    <div style={{ fontSize: '56px', fontWeight: '900', background: 'linear-gradient(135deg, #F5B82E, #FFD97A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '8px' }}>{s.v}</div>
                    <div style={{ fontSize: '12px', color: 'rgba(220,229,239,0.6)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{s.l}</div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Why PARTOSOLAR */}
      <AnimatedSection direction="up">
        <section style={{ background: '#071426', padding: '100px 24px' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <span style={{ width: '32px', height: '1px', background: '#F5B82E' }} />
                <span style={{ fontSize: '12px', fontWeight: 'bold', letterSpacing: '0.3em', color: '#F5B82E', textTransform: 'uppercase' }}>
                  {dict.about.capabilities.title}
                </span>
                <span style={{ width: '32px', height: '1px', background: '#F5B82E' }} />
              </div>
              <h2 style={{ fontSize: '48px', fontWeight: '900', color: 'white', marginBottom: '16px' }}>
                {dict.about.title}
              </h2>
              <p style={{ fontSize: '18px', color: 'rgba(220,229,239,0.7)', maxWidth: '700px', margin: '0 auto' }}>
                {dict.about.subtitle}
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
              {[
                { Icon: Globe, title: 'Global Reach', desc: 'Operations across Middle East, Asia Pacific, and Europe.', color: '#168BFF' },
                { Icon: Shield, title: 'Quality First', desc: 'Tier-1 equipment with full traceability and warranties.', color: '#168BFF' },
                { Icon: Award, title: 'Proven Track Record', desc: '500+ MW delivered across 15+ countries.', color: '#168BFF' },
              ].map((item, i) => (
                <AnimatedSection key={i} direction="up" delay={i * 0.15}>
                  <div
                    className="hover-lift"
                    style={{
                      padding: '32px',
                      borderRadius: '16px',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.05)',
                    }}
                  >
                    <div style={{ width: '56px', height: '56px', borderRadius: '12px', background: 'rgba(22,139,255,0.1)', border: '1px solid rgba(22,139,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                      <item.Icon style={{ width: '28px', height: '28px', color: item.color }} strokeWidth={1.8} />
                    </div>
                    <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: 'white', marginBottom: '12px' }}>{item.title}</h3>
                    <p style={{ fontSize: '14px', color: 'rgba(220,229,239,0.7)', lineHeight: '1.6' }}>{item.desc}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* CTA */}
      <AnimatedSection direction="scale">
        <section style={{ background: 'linear-gradient(135deg, #0C2038, #071426)', padding: '100px 24px' }}>
          <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
            <h2 style={{ fontSize: '48px', fontWeight: '900', color: 'white', marginBottom: '24px' }}>
              {dict.contact.title}
            </h2>
            <p style={{ fontSize: '18px', color: 'rgba(220,229,239,0.7)', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px' }}>
              {dict.contact.subtitle}
            </p>
            <Link href={`/${locale}/contact`} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '16px 32px', fontSize: '14px', fontWeight: 'bold', color: '#071426', background: '#F5B82E', borderRadius: '9999px', textDecoration: 'none' }} className="hover-glow">
              {dict.epc.cta}
              <ArrowRight style={{ width: '16px', height: '16px' }} />
            </Link>
          </div>
        </section>
      </AnimatedSection>
    </div>
  );
}
