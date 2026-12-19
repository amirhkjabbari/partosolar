'use client';

import { Sun } from 'lucide-react';
import { useTranslations } from 'next-intl';

export function Loader() {
  const t = useTranslations('common');
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-brand-bg">
      <div className="relative">
        <div className="absolute inset-0 rounded-full bg-brand-gold/20 blur-2xl animate-pulse" />
        <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-brand-gold to-brand-blue flex items-center justify-center animate-spin" style={{ animationDuration: '3s' }}>
          <img src="/logo.png" alt="PartoSolar" className="w-16 h-16 object-contain" />
        </div>
      </div>
      <p className="mt-8 text-sm uppercase tracking-[0.3em] text-brand-gray/60">
        {t('loading')}
      </p>
    </div>
  );
}