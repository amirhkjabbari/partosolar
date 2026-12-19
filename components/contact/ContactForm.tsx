'use client';

import { useState } from 'react';
import { useSearchParams, usePathname } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations, useLocale } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import { contactSchema, type ContactFormData } from '@/lib/validation/contact';

export function ContactForm() {
  const t = useTranslations('contact');
  const locale = useLocale();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const lang = pathname.startsWith('/fa') ? 'fa' : 'en';
  const product = searchParams.get('product') || '';
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setStatus('submitting');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus('success');
        reset();
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const projectTypes = [
    { value: 'panels', label: t('projectTypes.panels') },
    { value: 'inverters', label: t('projectTypes.inverters') },
    { value: 'storage', label: t('projectTypes.storage') },
    { value: 'commercial', label: t('projectTypes.commercial') },
    { value: 'industrial', label: t('projectTypes.industrial') },
    { value: 'utility', label: t('projectTypes.utility') },
    { value: 'epc', label: t('projectTypes.epc') },
  ];

  const inputClass =
    'w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-brand-gray/40 focus:outline-none focus:border-brand-gold focus:bg-white/10 transition-all';

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-brand-gray/60 mb-2">
            {t('form.name')} *
          </label>
          <input {...register('name')} className={inputClass} />
          {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>}
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-brand-gray/60 mb-2">
            {t('form.company')}
          </label>
          <input {...register('company')} className={inputClass} />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-brand-gray/60 mb-2">
            {t('form.email')} *
          </label>
          <input type="email" {...register('email')} className={inputClass} dir="ltr" />
          {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-brand-gray/60 mb-2">
            {t('form.phone')} *
          </label>
          <input {...register('phone')} className={inputClass} dir="ltr" />
          {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone.message}</p>}
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-brand-gray/60 mb-2">
            {t('form.country')} *
          </label>
          <input {...register('country')} className={inputClass} />
          {errors.country && <p className="mt-1 text-xs text-red-400">{errors.country.message}</p>}
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-brand-gray/60 mb-2">
            {t('form.projectType')} *
          </label>
          <select {...register('projectType')} className={inputClass}>
            {projectTypes.map((pt) => (
              <option key={pt.value} value={pt.value} className="bg-brand-bg text-white">
                {pt.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-brand-gray/60 mb-2">
            {t('form.capacity')}
          </label>
          <input {...register('capacity')} className={inputClass} placeholder="e.g. 10 MW" dir="ltr" />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-brand-gray/60 mb-2">
            {t('form.interest')}
          </label>
          <input {...register('interest')} className={inputClass} defaultValue={product} placeholder={product || (lang === 'fa' ? 'مثلاً: 720 W Trina Solar panel' : 'e.g. 720 W Trina Solar panel')} />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-brand-gray/60 mb-2">
          {t('form.description')} *
        </label>
        {product ? (
            <textarea {...register('description')} rows={5} className={inputClass} defaultValue={lang === 'fa' ? `من به محصول ${product} علاقه‌مند هستم. لطفاً اطلاعات بیشتر و قیمت ارسال کنید.` : `I'm interested in ${product}. Please send me more information and a quotation.`} />
          ) : (
            <textarea {...register('description')} rows={5} className={inputClass} />
          )}
        {errors.description && (
          <p className="mt-1 text-xs text-red-400">{errors.description.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-bold uppercase tracking-widest text-brand-bg bg-gradient-to-r from-brand-gold to-yellow-400 rounded-full glow-gold hover:scale-[1.02] transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === 'submitting' ? (
          <>
            <div className="w-4 h-4 border-2 border-brand-bg border-t-transparent rounded-full animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            {t('form.submit')}
          </>
        )}
      </button>

      <AnimatePresence>
        {status === 'success' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2 p-4 bg-green-500/10 border border-green-500/30 rounded-lg text-green-400 text-sm"
          >
            <CheckCircle className="w-5 h-5" />
            {t('form.success')}
          </motion.div>
        )}
        {status === 'error' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm"
          >
            <AlertCircle className="w-5 h-5" />
            {t('form.error')}
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}