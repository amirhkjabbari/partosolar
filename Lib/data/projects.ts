export interface Project {
  slug: string;
  name: { en: string; fa: string };
  location: { en: string; fa: string };
  capacity: string;
  type: { en: string; fa: string };
  technology: { en: string; fa: string };
  image: string;
  description: { en: string; fa: string };
  status: 'completed' | 'in-progress' | 'planned';
}

export const projects: Project[] = [
  {
    slug: 'kerman-50mw',
    name: { en: 'Kerman Utility Solar Farm', fa: 'نیروگاه خورشیدی کرمان' },
    location: { en: 'Kerman, Iran', fa: 'کرمان، ایران' },
    capacity: '50 MW',
    type: { en: 'Utility-Scale Ground-Mounted', fa: 'مقیاس یوتیلیتی زمینی' },
    technology: { en: 'N-Type TOPCon + String Inverters', fa: 'N-Type TOPCon + اینورتر استرینگی' },
    image: '/images/projects/kerman.jpg',
    description: {
      en: 'A 50MW utility-scale solar power plant featuring high-efficiency N-type modules and advanced string inverter topology.',
      fa: 'نیروگاه خورشیدی ۵۰ مگاواتی مقیاس یوتیلیتی با ماژول‌های N-Type پربازده و توپولوژی اینورتر استرینگی پیشرفته.',
    },
    status: 'completed',
  },
  {
    slug: 'dubai-commercial-5mw',
    name: { en: 'Dubai Commercial Rooftop', fa: 'پشت‌بام تجاری دبی' },
    location: { en: 'Dubai, UAE', fa: 'دبی، امارات' },
    capacity: '5 MW',
    type: { en: 'Commercial Rooftop', fa: 'پشت‌بام تجاری' },
    technology: { en: 'Bifacial HJT + Hybrid Inverters', fa: 'HJT دوطرفه + اینورتر هیبریدی' },
    image: '/images/projects/dubai.jpg',
    description: {
      en: 'A 5MW commercial rooftop installation delivering clean energy to a logistics hub.',
      fa: 'نصب ۵ مگاواتی پشت‌بام تجاری که انرژی پاک را به یک مرکز لجستیک می‌رساند.',
    },
    status: 'completed',
  },
  {
    slug: 'shanghai-industrial-12mw',
    name: { en: 'Shanghai Industrial Complex', fa: 'مجتمع صنعتی شانگهای' },
    location: { en: 'Shanghai, China', fa: 'شانگهای، چین' },
    capacity: '12 MW',
    type: { en: 'Industrial Solar + BESS', fa: 'خورشیدی صنعتی + BESS' },
    technology: { en: 'Bifacial + 4MWh BESS', fa: 'دوطرفه + BESS ۴MWh' },
    image: '/images/projects/shanghai.jpg',
    description: {
      en: 'An integrated industrial solar system with battery storage for peak-shaving and backup power.',
      fa: 'سیستم خورشیدی صنعتی یکپارچه با ذخیره‌سازی باتری برای کاهش پیک و برق پشتیبان.',
    },
    status: 'in-progress',
  },
  {
    slug: 'tehran-hybrid-2mw',
    name: { en: 'Tehran Hybrid Solar System', fa: 'سیستم هیبریدی خورشیدی تهران' },
    location: { en: 'Tehran, Iran', fa: 'تهران، ایران' },
    capacity: '2 MW',
    type: { en: 'Hybrid Solar + Storage', fa: 'خورشیدی هیبریدی + ذخیره‌سازی' },
    technology: { en: 'Monocrystalline + LiFePO₄', fa: 'مونوکریستال + LiFePO₄' },
    image: '/images/projects/tehran.jpg',
    description: {
      en: 'A hybrid solar and storage system providing resilient power for a data center facility.',
      fa: 'سیستم هیبریدی خورشیدی و ذخیره‌سازی برای تأمین برق پایدار یک مرکز داده.',
    },
    status: 'completed',
  },
];