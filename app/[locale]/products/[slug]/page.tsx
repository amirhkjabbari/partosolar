import { getDictionary } from '@/lib/i18n/get-dictionary';
import type { Locale } from '@/lib/i18n/config';
import { categoryLabels } from '@/lib/data/products';
import { getProductBySlug, getProducts } from '@/lib/data/cms';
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
  return getProducts().map((p) => ({ slug: p.slug }));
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
  const relatedProducts = getProducts().filter(p => p.category === product?.category && p.slug !== product.slug).slice(0, 3);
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
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-brand-gray/60 mb-8">
            <a href={`/${locale}`} className="hover:text-brand-gold transition-colors">{lang === 'fa' ? 'خانه' : 'Home'}</a>
            <span>/</span>
            <a href={`/${locale}/products`} className="hover:text-brand-gold transition-colors">{dict.products.title}</a>
            <span>/</span>
            <span className="text-white font-semibold">{product.name[lang]}</span>
          </nav>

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
                <Button href={`/${locale}/contact?product=${encodeURIComponent(product.name[lang])}`} size="lg">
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
            {(product.specs || []).map((spec, i) => (
              <div
                key={i}
                className={`flex items-center justify-between px-6 py-5 ${
                  i !== (product.specs || []).length - 1 ? 'border-b border-white/5' : ''
                }`}
              >
                <span className="text-sm text-brand-gray/70">{spec.label[lang]}</span>
                <span className="text-sm font-bold text-white">{spec.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="relative py-24 bg-brand-bg-alt">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-8 h-px bg-brand-gold" />
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-gold">{lang === 'fa' ? '\u0645\u062D\u0635\u0648\u0644\u0627\u062A \u0645\u0631\u0628\u0648\u0637\u0647' : 'Related Products'}</span>
              <span className="w-8 h-px bg-brand-gold" />
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white text-center mb-12">{lang === 'fa' ? '\u0645\u062D\u0635\u0648\u0644\u0627\u062A \u0647\u0645\u0633\u0627\u0646' : 'Similar Products'}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((rp) => (
                <a key={rp.slug} href={'/' + locale + '/products/' + rp.slug} className="group block rounded-2xl overflow-hidden bg-gradient-to-br from-white/5 to-transparent border border-white/5 hover:border-brand-gold/30 transition-all duration-300 hover:-translate-y-1">
                  <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-brand-blue/10 to-brand-bg-alt">
                    {rp.image ? (
                      <img src={rp.image} alt={rp.name[lang]} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center"><Zap className="w-16 h-16 text-brand-gold/60" /></div>
                    )}
                    <div className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-gold bg-brand-bg/80 backdrop-blur-sm rounded-full border border-brand-gold/30">
                      {categoryLabels[rp.category]?.[lang] || rp.category}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-brand-gold transition-colors">{rp.name[lang]}</h3>
                    <p className="text-sm text-brand-gray/70 line-clamp-2">{rp.shortDesc?.[lang] || ''}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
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