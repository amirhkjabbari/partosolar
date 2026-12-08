'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';
import { Menu, X, Sun, MessageCircle } from 'lucide-react';
import { locales, localeNames, type Locale, isRTL } from '@/lib/i18n/config';
import { AnimatePresence, motion } from 'framer-motion';

export function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const otherLocale: Locale = locale === 'en' ? 'fa' : 'en';
  const rtl = isRTL(locale);

  const switchLocale = () => {
    const segments = pathname.split('/').filter(Boolean);
    segments[0] = otherLocale;
    router.push('/' + segments.join('/'));
  };

  const navItems = [
    { href: `/${locale}`, label: t('home') },
    { href: `/${locale}/about`, label: t('about') },
    { href: `/${locale}/products`, label: t('products') },
    { href: `/${locale}/epc`, label: t('epc') },
    { href: `/${locale}/projects`, label: t('projects') },
    { href: `/${locale}/contact`, label: t('contact') },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-xl bg-brand-bg/70 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between h-16 md:h-20 ${rtl ? 'flex-row-reverse' : ''}`}>
          {/* Logo */}
          <Link href={`/${locale}`} className={`flex items-center gap-2 group ${rtl ? 'flex-row-reverse' : ''}`}>
            <div className="relative w-9 h-9 rounded-lg bg-gradient-to-br from-brand-gold to-brand-blue flex items-center justify-center glow-gold">
              <Sun className="w-5 h-5 text-brand-bg" strokeWidth={2.5} />
            </div>
            <div className={`flex flex-col leading-none ${rtl ? 'items-end' : ''}`}>
              <span className="text-lg font-extrabold tracking-tight text-white">
                PARTO<span className="text-gradient-gold">SOLAR</span>
              </span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-brand-gray/70">
                Energy Engineering
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className={`hidden lg:flex items-center gap-1 ${rtl ? 'flex-row-reverse' : ''}`}>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-2 text-sm font-medium text-brand-gray/80 hover:text-white transition-colors relative group"
              >
                {item.label}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-brand-gold group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className={`flex items-center gap-2 ${rtl ? 'flex-row-reverse' : ''}`}>
            <button
              onClick={switchLocale}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-brand-gray/80 hover:text-white border border-white/10 hover:border-brand-gold/50 rounded-full transition-all"
              dir={isRTL(otherLocale) ? 'rtl' : 'ltr'}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
              {localeNames[otherLocale]}
            </button>

            <a
              href="https://wa.me/989123456789"
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-green-600 hover:bg-green-500 rounded-full transition-all ${rtl ? 'flex-row-reverse' : ''}`}
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp
            </a>

            <Link
              href={`/${locale}/contact`}
              className="hidden md:inline-flex items-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-brand-bg bg-gradient-to-r from-brand-gold to-yellow-400 hover:from-yellow-400 hover:to-brand-gold rounded-full transition-all glow-gold"
            >
              {t('quote')}
            </Link>

            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden p-2 text-white"
              aria-label="Menu"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden border-t border-white/5 bg-brand-bg/95 backdrop-blur-xl overflow-hidden"
          >
            <nav className="px-4 py-4 flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`px-3 py-3 text-base font-medium text-brand-gray/80 hover:text-white hover:bg-white/5 rounded-lg transition-colors ${rtl ? 'text-right' : ''}`}
                >
                  {item.label}
                </Link>
              ))}
              <div className={`flex gap-2 mt-3 pt-3 border-t border-white/5 ${rtl ? 'flex-row-reverse' : ''}`}>
                <button
                  onClick={switchLocale}
                  className="flex-1 px-3 py-2 text-sm font-semibold text-white border border-white/10 rounded-lg"
                  dir={isRTL(otherLocale) ? 'rtl' : 'ltr'}
                >
                  {localeNames[otherLocale]}
                </button>
                <Link
                  href={`/${locale}/contact`}
                  onClick={() => setOpen(false)}
                  className="flex-1 px-3 py-2 text-sm font-bold text-brand-bg bg-brand-gold rounded-lg text-center"
                >
                  {t('quote')}
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
