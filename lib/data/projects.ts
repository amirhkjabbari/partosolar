export type ProjectStatus = 'completed' | 'in-progress' | 'planned';

export interface Project {
  slug: string;
  name: { en: string; fa: string };
  title: { en: string; fa: string };
  location: { en: string; fa: string };
  country: { en: string; fa: string };
  capacity: string;
  type: { en: string; fa: string };
  technology: { en: string; fa: string };
  year: number;
  description: { en: string; fa: string };
  status: ProjectStatus;
  image?: string;
}

export const statusLabels: Record<ProjectStatus, { en: string; fa: string }> = {
  completed: { en: 'Completed', fa: 'تکمیل شده' },
  'in-progress': { en: 'In Progress', fa: 'در حال انجام' },
  planned: { en: 'Planned', fa: 'برنامه‌ریزی شده' },
};

export const statusColors: Record<ProjectStatus, string> = {
  completed: 'border-green-500 text-green-400',
  'in-progress': 'border-yellow-500 text-yellow-400',
  planned: 'border-blue-500 text-blue-400',
};

export const projects: Project[] = [
  {
    slug: 'kerman-utility-plant',
    name: { en: 'Kerman Utility-Scale Solar Plant', fa: 'نیروگاه خورشیدی مقیاس بزرگ کرمان' },
    title: { en: 'Kerman Utility-Scale Solar Plant', fa: 'نیروگاه خورشیدی مقیاس بزرگ کرمان' },
    location: { en: 'Kerman Province', fa: 'استان کرمان' },
    country: { en: 'Iran', fa: 'ایران' },
    capacity: '120 MW',
    type: { en: 'Utility-Scale', fa: 'مقیاس بزرگ' },
    technology: { en: 'Bifacial TOPCon + Trackers', fa: 'دوطرفه TOPCon + ردیاب' },
    year: 2025,
    description: {
      en: 'Full EPC delivery including 230kV substation and 18-month construction schedule.',
      fa: 'تحویل کامل EPC شامل پست ۲۳۰ کیلوولت و برنامه ساخت ۱۸ ماهه.',
    },
    status: 'in-progress',
  },
  {
    slug: 'yazd-industrial-rooftop',
    name: { en: 'Yazd Industrial Rooftop Cluster', fa: 'مجموعه پشت‌بام صنعتی یزد' },
    title: { en: 'Yazd Industrial Rooftop Cluster', fa: 'مجموعه پشت‌بام صنعتی یزد' },
    location: { en: 'Yazd Province', fa: 'استان یزد' },
    country: { en: 'Iran', fa: 'ایران' },
    capacity: '35 MW',
    type: { en: 'Industrial', fa: 'صنعتی' },
    technology: { en: 'Monocrystalline PERC', fa: 'مونوکریستال PERC' },
    year: 2024,
    description: {
      en: 'Rooftop PV cluster across 12 industrial facilities with self-consumption optimization.',
      fa: 'مجموعه PV پشت‌بام در ۱۲ واحد صنعتی با بهینه‌سازی مصرف داخلی.',
    },
    status: 'completed',
  },
  {
    slug: 'oman-commercial-bess',
    name: { en: 'Muscat Commercial + BESS', fa: 'تجاری مسقط + باتری' },
    title: { en: 'Muscat Commercial + BESS', fa: 'تجاری مسقط + باتری' },
    location: { en: 'Muscat', fa: 'مسقط' },
    country: { en: 'Oman', fa: 'عمان' },
    capacity: '18 MW / 8 MWh',
    type: { en: 'Commercial + Storage', fa: 'تجاری + ذخیره‌سازی' },
    technology: { en: 'TOPCon + LiFePO4 BESS', fa: 'TOPCon + باتری LiFePO4' },
    year: 2025,
    description: {
      en: 'Hybrid solar and battery storage system for peak shaving and backup power.',
      fa: 'سیستم هیبریدی خورشیدی و ذخیره‌سازی باتری برای مدیریت پیک و برق اضطراری.',
    },
    status: 'in-progress',
  },
  {
    slug: 'uzbekistan-agri-pv',
    name: { en: 'Samarkand Agri-PV Park', fa: 'پارک آگری‌PV سمرقند' },
    title: { en: 'Samarkand Agri-PV Park', fa: 'پارک آگری‌PV سمرقند' },
    location: { en: 'Samarkand', fa: 'سمرقند' },
    country: { en: 'Uzbekistan', fa: 'ازبکستان' },
    capacity: '60 MW',
    type: { en: 'Utility-Scale', fa: 'مقیاس بزرگ' },
    technology: { en: 'Bifacial + Trackers', fa: 'دوطرفه + ردیاب' },
    year: 2024,
    description: {
      en: 'Agrivoltaic installation combining solar generation with agricultural land use.',
      fa: 'نصب آگری‌ولتائیک ترکیب تولید خورشیدی با کاربری کشاورزی زمین.',
    },
    status: 'completed',
  },
];
