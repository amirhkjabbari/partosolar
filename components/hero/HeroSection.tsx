'use client';
import { useEffect, useState } from "react";

import { useTranslations, useLocale } from 'next-intl';
import { ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';
import HeroWords from "@/components/ui/HeroWords";

export function HeroSection({ title, title2, subtitle, bgImages }: { title?: string; title2?: string; subtitle?: string; bgImages?: string[] } = {}) {
  const [bgIdx, setBgIdx] = useState(0);
  useEffect(() => {
    if (!bgImages || bgImages.length < 2) return;
    const t = setInterval(() => setBgIdx((i: number) => (i + 1) % bgImages.length), 6000);
    return () => clearInterval(t);
  }, [bgImages && bgImages.length]);
  const t = useTranslations('hero');
  const locale = useLocale();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#071426] via-[#0C2038] to-[#071426]" />
        {bgImages && bgImages.length > 0 && (
          <div className="absolute inset-0 overflow-hidden">
            {bgImages.map((src: string, i: number) => (
              <img
                key={i}
                src={src}
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition-opacity duration-[2000ms] ken"
                style={{ opacity: i === bgIdx ? 1 : 0 }}
              />
            ))}
            <div className="absolute inset-0 bg-[#071426]/55" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-transparent to-[#071426]/50" />
          </div>
        )}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />

      {/* Animated glow orbs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#168BFF]/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-[#F5B82E]/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-32 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-[#F5B82E]/30 backdrop-blur-sm mb-8 animate-fade-in-up">
          <Sparkles className="w-4 h-4 text-[#F5B82E]" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F5B82E]">
            International Solar EPC
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.95] tracking-tight mb-8 animate-fade-in-up delay-200">
          <span className="block text-white"><HeroWords text={title || t('title1')} delay={300} /></span>
          <span className="block text-gradient-gold mt-2"><HeroWords text={title2 || t('title2')} delay={900} /></span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-3xl mx-auto text-base md:text-lg lg:text-xl text-[#DCE5EF]/70 leading-relaxed mb-12 animate-fade-in-up delay-400">
          <span className="hero-anim-sub">{subtitle || t('subtitle')}</span>
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-600">
          <Link
            href={`/${locale}/products`}
            className="group inline-flex items-center gap-2 px-8 py-4 text-sm font-bold uppercase tracking-widest text-[#071426] bg-gradient-to-r from-[#F5B82E] to-yellow-400 rounded-full glow-gold hover:scale-105 transition-transform"
          >
            {t('cta1')}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href={`/${locale}/contact`}
            className="inline-flex items-center gap-2 px-8 py-4 text-sm font-bold uppercase tracking-widest text-white border border-white/20 hover:border-[#F5B82E] hover:text-[#F5B82E] rounded-full transition-all"
          >
            {t('cta2')}
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto animate-fade-in-up delay-1000">
          {[
            { v: '500+', l: 'MW Delivered' },
            { v: '40+', l: 'Projects' },
            { v: '15+', l: 'Countries' },
            { v: '20+', l: 'Years' },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl md:text-4xl font-black text-gradient-blue">{s.v}</div>
              <div className="text-xs uppercase tracking-widest text-[#DCE5EF]/50 mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-[#DCE5EF]/40 flex items-start justify-center p-1">
          <div className="w-1 h-2 bg-[#F5B82E] rounded-full" />
        </div>
      </div>
    </section>
  );
}

