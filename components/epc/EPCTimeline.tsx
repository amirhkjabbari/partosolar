'use client';

import { useLocale } from 'next-intl';
import { epcStages } from '@/lib/data/epc-stages';
import { CheckCircle } from 'lucide-react';

export function EPCTimeline() {
  const locale = useLocale();
  const lang = locale as 'en' | 'fa';

  return (
    <div className="relative">
      <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-brand-gold via-brand-blue to-transparent" />

      {epcStages.map((stage, i) => {
        const isEven = i % 2 === 0;
        return (
          <div key={stage.id} className={`relative flex items-center mb-12 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} flex-row animate-fade-in-up`} style={{ animationDelay: `${i * 50}ms` }}>
            <div className={`flex-1 ${isEven ? 'md:pr-12 md:text-right' : 'md:pl-12'} pl-16 md:pl-0`}>
              <div className="p-6 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/5 hover:border-brand-gold/30 transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-brand-gold/20 border border-brand-gold/40 text-brand-gold text-xs font-bold">
                    {String(stage.id).padStart(2, '0')}
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold text-white">
                    {stage.title[lang]}
                  </h3>
                </div>
                <p className="text-sm text-brand-gray/70 leading-relaxed mb-4">
                  {stage.description[lang]}
                </p>
                <ul className="space-y-1.5">
                  {stage.deliverables[lang].map((d, j) => (
                    <li key={j} className="flex items-start gap-2 text-xs text-brand-gray/60">
                      <CheckCircle className="w-3.5 h-3.5 text-brand-gold mt-0.5 flex-shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 w-3 h-3 rounded-full bg-brand-gold border-2 border-brand-bg shadow-lg shadow-brand-gold/50 z-10" />
            <div className="hidden md:block flex-1" />
          </div>
        );
      })}
    </div>
  );
}
