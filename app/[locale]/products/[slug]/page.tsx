import { getDictionary } from '@/lib/i18n/get-dictionary';
import type { Locale } from '@/lib/i18n/config';
import { getProductBySlug, products, categoryLabels } from '@/lib/data/products';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Button } from '@/components/ui/Button';
import { ArrowLeft, ArrowRight, Download, Check, Zap, Battery, Cpu, Plug, LayoutGrid } from 'lucide-react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

interface Props {
  params: { locale: string; slug: string };
}

const categoryIcons = {
  panels: Zap,
  inverters: Cpu,
  storage: Battery,
  electrical: Plug,
  systems: LayoutGrid,
};

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProductBySlug(params.slug);
  if (!product) return { title: 'Product not found' };
  const dict = await getDictionary(params.locale as Locale);
  return {
    title: `PARTOSOLAR — ${product.name[params.locale as 'en' | 'fa']}`,
    description: product.shortDesc[params.locale as 'en' | 'fa'],
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const dict = await getDictionary(params.locale as Locale);
  const locale = params.locale as Locale;
  const lang = locale as 'en' | 'fa';
  const Icon = categoryIcons[product.category];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 md:py-32 bg-gradient-to-b from-brand-bg to-brand-bg-alt overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        <div className="relative max-w-6xl mx-auto px-6">
          <a
            href={`/${locale}/products`}
            className="inline-flex items-center gap-2 text-sm text-brand-gray/60 hover:text-brand-gold transition-colors mb-8"
          >
            {lang === 'fa' ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
            {dict.products.title}
          </a>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-brand-blue/10 to-brand-bg-alt border border-white/5">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-brand-gold/20 blur-3xl rounded-full" />
                  <Icon className="relative w-32 h-32 text-brand-gold/80" strokeWidth={1.5} />
                </div>
              </div>
              <div className="absolute top-4 left-4 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-gold bg-brand-bg/80 backdrop-blur-sm rounded-full border border-brand-gold/30">
                {categoryLabels[product.category][lang]}
              </div>
            </div>

            {/* Info */}
            <div>
              <h1 className="text-3xl md:text-5xl font-black text-white leading-tight mb-4">
                {product.name[lang]}
              </h1>
              <p className="text-lg text-brand-gray/70 leading-relaxed mb-6">
                {product.shortDesc[lang]}
              </p>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3">
                  <span className="text-xs uppercase tracking-wider text-brand-gray/50 w-32">
                    {dict.products.manufacturer}
                  </span>
                  <span className="text-sm text-white font-semibold">{product.manufacturer}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs uppercase tracking-wider text-brand-gray/50 w-32">
                    {dict.products.category}
                  </span>
                  <span className="text-sm text-white font-semibold">
                    {categoryLabels[product.category][lang]}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button href={`/${locale}/contact`} size="lg">
                  {dict.products.requestQuote}
                </Button>
                {product.datasheet && (
                  <Button variant="outline" size="lg">
                    <Download className="w-4 h-4" />
                    {dict.products.downloadDatasheet}
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="relative py-24 bg-brand-bg">
        <div className="max-w-4xl mx-auto px-6">
          <SectionTitle
            eyebrow={dict.products.specifications}
            title={dict.products.specifications}
            align="center"
          />
          <div className="rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/5 overflow-hidden">
            {product.specs.map((spec, i) => (
              <div
                key={i}
                className={`flex items-center justify-between px-6 py-5 ${
                  i !== product.specs.length - 1 ? 'border-b border-white/5' : ''
                }`}
              >
                <span className="text-sm text-brand-gray/70">{spec.label[lang]}</span>
                <span className="text-sm font-bold text-white">{spec.value}</span>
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
            {dict.products.requestQuote}
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </section>
    </div>
  );
}