import { getDictionary } from '@/lib/i18n/get-dictionary';
import type { Locale } from '@/lib/i18n/config';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { ProductCard } from '@/components/products/ProductCard';
import { products, categoryLabels, type ProductCategory } from '@/lib/data/products';
import type { Metadata } from 'next';

interface Props {
  params: { locale: string };
  searchParams: { cat?: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const dict = await getDictionary(params.locale as Locale);
  return {
    title: `PARTOSOLAR — ${dict.products.title}`,
    description: dict.products.subtitle,
  };
}

export default async function ProductsPage({ params, searchParams }: Props) {
  const dict = await getDictionary(params.locale as Locale);
  const locale = params.locale as Locale;
  const activeCat = (searchParams.cat as ProductCategory) || null;

  const filtered = activeCat
    ? products.filter((p) => p.category === activeCat)
    : products;

  const categories = Object.entries(categoryLabels) as [ProductCategory, { en: string; fa: string }][];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 md:py-32 bg-gradient-to-b from-brand-bg to-brand-bg-alt overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-blue/10 rounded-full blur-3xl" />
        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <SectionTitle
            eyebrow={dict.products.title}
            title={dict.products.title}
            subtitle={dict.products.subtitle}
          />
        </div>
      </section>

      {/* Category filter */}
      <section className="relative py-12 bg-brand-bg-alt border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`/${locale}/products`}
              className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-full border transition-all ${
                !activeCat
                  ? 'bg-brand-gold text-brand-bg border-brand-gold'
                  : 'bg-white/5 text-brand-gray/70 border-white/10 hover:border-brand-gold/40 hover:text-white'
              }`}
            >
              {dict.products.all}
            </a>
            {categories.map(([key, label]) => (
              <a
                key={key}
                href={`/${locale}/products?cat=${key}`}
                className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-full border transition-all ${
                  activeCat === key
                    ? 'bg-brand-gold text-brand-bg border-brand-gold'
                    : 'bg-white/5 text-brand-gray/70 border-white/10 hover:border-brand-gold/40 hover:text-white'
                }`}
              >
                {label[locale]}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Products grid */}
      <section className="relative py-24 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-6">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-brand-gray/60">No products found in this category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((product, i) => (
                <ProductCard key={product.slug} product={product} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}