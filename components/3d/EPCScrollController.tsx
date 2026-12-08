'use client';

import { useEffect, useRef, useState, lazy, Suspense } from 'react';
import { useTranslations } from 'next-intl';
import { Loader } from '@/components/ui/Loader';

const SolarFarmScene = lazy(() =>
  import('./SolarFarmScene').then((m) => ({ default: m.SolarFarmScene }))
);

const STAGE_COUNT = 10;

const STAGES_EN = [
  'Site Assessment & Survey',
  'Foundation Installation',
  'Mounting Structure Assembly',
  'Solar Panel Installation',
  'DC Cabling & Connections',
  'Inverter Integration',
  'Battery Energy Storage',
  'Transformer & Grid Connection',
  'System Commissioning',
  'Full Solar Farm Operational',
];

const STAGES_FA = [
  'ارزیابی و نقشه‌برداری سایت',
  'نصب فونداسیون',
  'مونتاژ سازه نگهدارنده',
  'نصب پنل‌های خورشیدی',
  'کابل‌کشی DC و اتصالات',
  'یکپارچه‌سازی اینورتر',
  'ذخیره‌سازی انرژی باتری',
  'ترانسفورماتور و اتصال به شبکه',
  'راه‌اندازی سیستم',
  'نیروگاه خورشیدی کامل و عملیاتی',
];

export function EPCScrollController() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [currentStage, setCurrentStage] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const scrollable = rect.height - viewportH;
      const scrolled = -rect.top;
      const p = Math.max(0, Math.min(1, scrolled / scrollable));
      setProgress(p);
      setCurrentStage(Math.min(STAGE_COUNT - 1, Math.floor(p * STAGE_COUNT)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const lang = typeof window !== 'undefined' && window.location.pathname.includes('/fa') ? 'fa' : 'en';
  const stages = lang === 'fa' ? STAGES_FA : STAGES_EN;

  return (
    <div ref={containerRef} className="relative" style={{ height: `${STAGE_COUNT * 100}vh` }}>
      <div className="fixed inset-0 z-0">
        {!loaded && <Loader />}
        <Suspense fallback={<Loader />}>
          <SolarFarmScene progress={progress} />
        </Suspense>
      </div>

      <div className="relative z-10 pointer-events-none">
        {stages.map((stage, i) => (
          <div
            key={i}
            className="h-screen flex items-center px-6 md:px-16"
            style={{ opacity: currentStage === i ? 1 : 0.15, transition: 'opacity 0.5s' }}
          >
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-brand-gold/20 border border-brand-gold/50 flex items-center justify-center backdrop-blur-sm">
                  <span className="text-brand-gold font-bold text-sm">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="h-px w-16 bg-gradient-to-r from-brand-gold to-transparent" />
              </div>
              <h3 className="text-2xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight drop-shadow-2xl">
                {stage}
              </h3>
            </div>
          </div>
        ))}

        <div
          className="h-screen flex items-center justify-center px-6"
          style={{ opacity: progress > 0.95 ? 1 : 0, transition: 'opacity 0.5s' }}
        >
          <div className="text-center max-w-3xl pointer-events-auto">
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-[1.05] mb-6 drop-shadow-2xl">
              <span className="text-gradient-gold">Your Solar Farm,</span>
              <br />
              Ready to Power the Future.
            </h2>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 text-sm font-bold uppercase tracking-widest text-brand-bg bg-gradient-to-r from-brand-gold to-yellow-400 rounded-full glow-gold hover:scale-105 transition-transform"
            >
              Start Your Project
            </a>
          </div>
        </div>
      </div>

      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-20 hidden md:flex flex-col gap-2">
        {stages.map((_, i) => (
          <div
            key={i}
            className="w-1 rounded-full transition-all duration-300"
            style={{
              height: currentStage === i ? 32 : 12,
              background: currentStage === i ? '#F5B82E' : 'rgba(255,255,255,0.2)',
            }}
          />
        ))}
      </div>

      {progress < 0.05 && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs uppercase tracking-[0.3em] text-brand-gray/60">
            Scroll to explore
          </span>
          <div className="w-6 h-10 rounded-full border-2 border-brand-gray/40 flex items-start justify-center p-1">
            <div className="w-1 h-2 bg-brand-gold rounded-full" />
          </div>
        </div>
      )}
    </div>
  );
}
