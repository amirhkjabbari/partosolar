export interface EPCStage {
  id: number;
  title: { en: string; fa: string };
  description: { en: string; fa: string };
  deliverables: { en: string[]; fa: string[] };
}

export const epcStages: EPCStage[] = [
  {
    id: 1,
    title: { en: 'Feasibility Study', fa: 'مطالعات امکان‌سنجی' },
    description: {
      en: 'Technical and economic assessment of the proposed solar project site.',
      fa: 'ارزیابی فنی و اقتصادی سایت پروژه خورشیدی پیشنهادی.',
    },
    deliverables: {
      en: ['Site assessment report', 'Preliminary energy yield', 'Financial model'],
      fa: ['گزارش ارزیابی سایت', 'تولید انرژی اولیه', 'مدل مالی'],
    },
  },
  {
    id: 2,
    title: { en: 'Site Survey & Topography', fa: 'نقشه‌برداری و توپوگرافی' },
    description: {
      en: 'Detailed topographic and geotechnical surveys to define the project layout.',
      fa: 'نقشه‌برداری دقیق توپوگرافی و ژئوتکنیک برای تعریف چیدمان پروژه.',
    },
    deliverables: {
      en: ['Topographic map', 'Geotechnical report', 'Site layout'],
      fa: ['نقشه توپوگرافی', 'گزارش ژئوتکنیک', 'طرح سایت'],
    },
  },
  {
    id: 3,
    title: { en: 'Energy Yield Assessment', fa: 'ارزیابی تولید انرژی' },
    description: {
      en: 'PVsyst simulation and long-term energy production modeling.',
      fa: 'شبیه‌سازی PVsyst و مدل‌سازی تولید انرژی بلندمدت.',
    },
    deliverables: {
      en: ['PVsyst report', 'P50/P90 estimates', 'Loss diagram'],
      fa: ['گزارش PVsyst', 'تخمین P50/P90', 'نمودار تلفات'],
    },
  },
  {
    id: 4,
    title: { en: 'Electrical Engineering', fa: 'مهندسی الکتریکال' },
    description: {
      en: 'Detailed electrical design including single-line diagrams, cable sizing, and protection.',
      fa: 'طراحی الکتریکی دقیق شامل نقشه‌های تک‌خطی، سایزینگ کابل و حفاظت.',
    },
    deliverables: {
      en: ['Single-line diagrams', 'Cable schedules', 'Protection coordination'],
      fa: ['نقشه تک‌خطی', 'جدول کابل', 'هماهنگی حفاظتی'],
    },
  },
  {
    id: 5,
    title: { en: 'Civil & Structural Engineering', fa: 'مهندسی عمران و سازه' },
    description: {
      en: 'Foundation design, mounting structure engineering, and civil works.',
      fa: 'طراحی فونداسیون، مهندسی سازه نگهدارنده و عملیات عمرانی.',
    },
    deliverables: {
      en: ['Foundation drawings', 'Structural calculations', 'Civil BoQ'],
      fa: ['نقشه فونداسیون', 'محاسبات سازه', 'فهرست بهای عمرانی'],
    },
  },
  {
    id: 6,
    title: { en: 'Procurement & Logistics', fa: 'تدارکات و لجستیک' },
    description: {
      en: 'Sourcing of Tier-1 equipment, international shipping, and customs clearance.',
      fa: 'تأمین تجهیزات Tier-1، حمل‌ونقل بین‌المللی و ترخیص کالا.',
    },
    deliverables: {
      en: ['Vendor list', 'Purchase orders', 'Logistics plan'],
      fa: ['لیست تأمین‌کنندگان', 'سفارش خرید', 'برنامه لجستیک'],
    },
  },
  {
    id: 7,
    title: { en: 'Construction & Installation', fa: 'ساخت و نصب' },
    description: {
      en: 'Civil works, mounting structure installation, and PV module mounting.',
      fa: 'عملیات عمرانی، نصب سازه نگهدارنده و نصب ماژول‌های PV.',
    },
    deliverables: {
      en: ['Construction schedule', 'Installation reports', 'HSE documentation'],
      fa: ['برنامه زمان‌بندی ساخت', 'گزارش نصب', 'مستندات HSE'],
    },
  },
  {
    id: 8,
    title: { en: 'Testing & Commissioning', fa: 'آزمایش و راه‌اندازی' },
    description: {
      en: 'Electrical testing, grid synchronization, and performance verification.',
      fa: 'آزمایش‌های الکتریکی، اتصال به شبکه و تأیید عملکرد.',
    },
    deliverables: {
      en: ['Commissioning report', 'Performance ratio', 'Grid compliance'],
      fa: ['گزارش راه‌اندازی', 'نسبت عملکرد', 'تأییدیه شبکه'],
    },
  },
  {
    id: 9,
    title: { en: 'Operation & Maintenance', fa: 'بهره‌برداری و نگهداری' },
    description: {
      en: 'Long-term O&M services including monitoring, cleaning, and preventive maintenance.',
      fa: 'خدمات O&M بلندمدت شامل مانیتورینگ، شست‌وشو و نگهداری پیشگیرانه.',
    },
    deliverables: {
      en: ['SCADA monitoring', 'O&M plan', 'Performance reports'],
      fa: ['مانیتورینگ SCADA', 'برنامه O&M', 'گزارش عملکرد'],
    },
  },
];