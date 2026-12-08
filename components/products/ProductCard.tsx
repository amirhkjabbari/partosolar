'use client';

import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowRight, Zap, Battery, Cpu, Plug, LayoutGrid } from 'lucide-react';
import type { Product } from '@/lib/data/products';
import { categoryLabels } from '@/lib/data/products';

const categoryIcons = {
  panels: Zap,
  inverters: Cpu,
  storage: Battery,
  electrical: Plug,
  systems: LayoutGrid,
};

interface Props {
  product: Product;
  index: number;
}

export function ProductCard({ product, index }: Props) {
  const locale = useLocale();
  const t = useTranslations('products');
  const Icon = categoryIcons[product.category];

  return (
    <div className="animate-fade-in-up" style={{ animationDelay: `${index * 50}ms` }}>
      <Link
        href={`/${locale}/products/${product.slug}`}
        className="group relative block h-full rounded-2xl bg-gradient-to-br from-brand-bg-alt to-brand-bg border border-white/5 hover:border-brand-gold/40 overflow-hidden transition-all duration-500"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-brand-blue/10 to-brand-bg">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-brand-gold/20 blur-3xl rounded-full" />
              <Icon className="relative w-20 h-20 text-brand-gold/80 group-hover:scale-110 transition-transform duration-500" strokeWidth={1.5} />
            </div>
          </div>
          <div className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-gold bg-brand-bg/80 backdrop-blur-sm rounded-full border border-brand-gold/30">
            {categoryLabels[product.category][locale as 'en' | 'fa']}
          </div>
          {product.featured && (
            <div className="absolute top-3 right-3 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-bg bg-brand-gold rounded-full">
              Featured
            </div>
          )}
        </div>

        <div className="p-5">
          <h3 className="text-lg font-bold text-white group-hover:text-brand-gold transition-colors leading-snug mb-2 min-h-[3.5rem]">
            {product.name[locale as 'en' | 'fa']}
          </h3>
          <p className="text-sm text-brand-gray/60 leading-relaxed line-clamp-2 mb-4">
            {product.shortDesc[locale as 'en' | 'fa']}
          </p>
          <div className="flex items-center justify-between pt-3 border-t border-white/5">
            <span className="text-xs text-brand-gray/50">{product.manufacturer}</span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-gold group-hover:gap-2 transition-all">
              {t('viewDetails')}
              <ArrowRight className="w-3 h-3" />
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}
