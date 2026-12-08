export interface EPCStage {
  id: number;
  title: { en: string; fa: string };
  description: { en: string; fa: string };
  deliverables: { en: string[]; fa: string[] };
}

export const epcStages: EPCStage[] = [
  {
    id: 1,
    title: { en: 'Site Assessment & Survey', fa: 'ارزیابی و نقشه‌برداری سایت' },
    description: { en: 'Comprehensive site analysis including solar irradiance, topography, and grid connectivity.', fa: 'تحلیل جامع سایت شامل تابش خورشیدی، توپوگرافی و اتصال به شبکه.' },
    deliverables: {
      en: ['Solar resource assessment', 'Topographic survey', 'Geotechnical analysis', 'Grid connection feasibility'],
      fa: ['ارزیابی منابع خورشیدی', 'نقشه‌برداری توپوگرافی', 'تحلیل ژئوتکنیک', 'امکان‌سنجی اتصال به شبکه'],
    },
  },
  {
    id: 2,
    title: { en: 'Engineering & Design', fa: 'مهندسی و طراحی' },
    description: { en: 'Detailed engineering design of PV system, electrical infrastructure, and civil works.', fa: 'طراحی مهندسی دقیق سیستم PV، زیرساخت الکتریکی و کارهای عمرانی.' },
    deliverables: {
      en: ['PV system layout', 'Single-line diagrams', 'Civil & structural drawings', 'Yield simulation report'],
      fa: ['چیدمان سیستم PV', 'دیاگرام‌های تک‌خطی', 'نقشه‌های عمرانی و سازه‌ای', 'گزارش شبیه‌سازی بازده'],
    },
  },
  {
    id: 3,
    title: { en: 'Procurement', fa: 'تأمین تجهیزات' },
    description: { en: 'Global sourcing of Tier-1 equipment with full traceability and quality assurance.', fa: 'تأمین جهانی تجهیزات Tier-1 با قابلیت ردیابی کامل و تضمین کیفیت.' },
    deliverables: {
      en: ['Vendor qualification', 'Equipment procurement', 'Quality inspection', 'Logistics coordination'],
      fa: ['صلاحیت‌سنجی تأمین‌کنندگان', 'خرید تجهیزات', 'بازرسی کیفیت', 'هماهنگی لجستیک'],
    },
  },
  {
    id: 4,
    title: { en: 'Construction', fa: 'ساخت و نصب' },
    description: { en: 'Professional installation of all system components following international standards.', fa: 'نصب حرفه‌ای تمام اجزای سیستم مطابق استانداردهای بین‌المللی.' },
    deliverables: {
      en: ['Civil works', 'Mounting structure installation', 'Panel installation', 'Electrical wiring'],
      fa: ['کارهای عمرانی', 'نصب سازه نگهدارنده', 'نصب پنل‌ها', 'کابل‌کشی الکتریکی'],
    },
  },
  {
    id: 5,
    title: { en: 'Commissioning & Handover', fa: 'راه‌اندازی و تحویل' },
    description: { en: 'System testing, performance verification, and official handover to the client.', fa: 'تست سیستم، تأیید عملکرد و تحویل رسمی به کارفرما.' },
    deliverables: {
      en: ['Performance testing', 'Grid synchronization', 'Documentation package', 'Training & handover'],
      fa: ['تست عملکرد', 'همگام‌سازی با شبکه', 'بسته مستندات', 'آموزش و تحویل'],
    },
  },
];
