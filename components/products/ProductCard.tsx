'use client';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowRight, Zap, Battery, Cpu, Plug, LayoutGrid } from 'lucide-react';
import { categoryLabels } from '@/lib/data/products';

const categoryIcons: Record<string, any> = {
  panels: Zap,
  inverters: Cpu,
  storage: Battery,
  electrical: Plug,
  systems: LayoutGrid,
};

interface Product {
  slug: string;
  name: { en: string; fa: string };
  shortDesc: { en: string; fa: string };
  category: string;
  manufacturer: string;
  featured: boolean;
  image?: string;
}

interface Props {
  product: Product;
  index: number;
}

export function ProductCard({ product, index }: Props) {
  const locale = useLocale();
  const t = useTranslations('products');
  const Icon = categoryIcons[product.category] || Zap;
  const lang = locale as 'en' | 'fa';

  return (
    <Link
      href={`/${locale}/products/${product.slug}`}
      className="group relative bg-brand-bg-alt border border-white/5 rounded-2xl overflow-hidden hover:border-brand-gold/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-gold/5"
    >
      {/* Image/Icon Area */}
      <div className="relative aspect-square bg-gradient-to-br from-brand-bg-alt to-brand-bg overflow-hidden">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name[lang]}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-brand-gold/20 blur-3xl rounded-full" />
              <Icon className="relative w-20 h-20 text-brand-gold/80 group-hover:scale-110 transition-transform duration-500" strokeWidth={1.5} />
            </div>
          </div>
        )}

        {/* Category Badge */}
        <div className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-gold bg-brand-bg/80 backdrop-blur-sm rounded-full border border-brand-gold/30">
          {categoryLabels[product.category as keyof typeof categoryLabels]?.[lang] || product.category}
        </div>

        {/* Featured Badge */}
        {product.featured && (
          <div className="absolute top-3 right-3 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-bg bg-brand-gold rounded-full">
            Featured
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-brand-gold transition-colors line-clamp-1">
          {product.name[lang]}
        </h3>
        <p className="text-sm text-brand-gray/70 leading-relaxed line-clamp-2 mb-4">
          {product.shortDesc[lang]}
        </p>
        <div className="flex items-center justify-between pt-3 border-t border-white/5">
          <span className="text-xs text-brand-gray/50">{product.manufacturer}</span>
          <ArrowRight className="w-4 h-4 text-brand-gold/60 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  );
}
