export type ProductCategory = 'panels' | 'inverters' | 'storage' | 'electrical' | 'systems';

export interface Product {
  slug: string;
  name: { en: string; fa: string };
  shortDesc: { en: string; fa: string };
  category: ProductCategory;
  manufacturer: string;
  featured?: boolean;
  datasheet?: string;
  specs: { label: { en: string; fa: string }; value: string }[];
}

export const categoryLabels: Record<ProductCategory, { en: string; fa: string }> = {
  panels: { en: 'Solar Panels', fa: 'پنل خورشیدی' },
  inverters: { en: 'Inverters', fa: 'اینورتر' },
  storage: { en: 'Battery Storage', fa: 'ذخیره‌سازی باتری' },
  electrical: { en: 'Electrical Equipment', fa: 'تجهیزات الکتریکی' },
  systems: { en: 'Complete Systems', fa: 'سیستم‌های کامل' },
};

export const products: Product[] = [
  {
    slug: 'tier1-monocrystalline-550w',
    name: { en: 'Tier-1 Monocrystalline 550W', fa: 'پنل مونوکریستالین Tier-1 ۵۵۰ وات' },
    shortDesc: { en: 'High-efficiency monocrystalline module for utility-scale projects.', fa: 'ماژول مونوکریستالین با بازده بالا برای پروژه‌های مقیاس بزرگ.' },
    category: 'panels',
    manufacturer: 'LONGi Solar',
    featured: true,
    datasheet: '/datasheets/longi-himalaya-550.pdf',
    specs: [
      { label: { en: 'Power Output', fa: 'توان خروجی' }, value: '550W' },
      { label: { en: 'Efficiency', fa: 'بازده' }, value: '21.3%' },
      { label: { en: 'Cell Type', fa: 'نوع سلول' }, value: 'Monocrystalline' },
      { label: { en: 'Warranty', fa: 'گارانتی' }, value: '25 years' },
    ],
  },
  {
    slug: 'topcon-bifacial-580w',
    name: { en: 'TOPCon Bifacial 580W', fa: 'پنل دوطرفه TOPCon ۵۸۰ وات' },
    shortDesc: { en: 'Bifacial TOPCon technology for maximum energy yield.', fa: 'فناوری دوطرفه TOPCon برای حداکثر بازده انرژی.' },
    category: 'panels',
    manufacturer: 'JinkoSolar',
    datasheet: '/datasheets/jinko-tiger-neo-580.pdf',
    specs: [
      { label: { en: 'Power Output', fa: 'توان خروجی' }, value: '580W' },
      { label: { en: 'Efficiency', fa: 'بازده' }, value: '22.1%' },
      { label: { en: 'Cell Type', fa: 'نوع سلول' }, value: 'TOPCon Bifacial' },
      { label: { en: 'Warranty', fa: 'گارانتی' }, value: '30 years' },
    ],
  },
  {
    slug: 'string-inverter-100kw',
    name: { en: 'String Inverter 100kW', fa: 'اینورتر استرینگ ۱۰۰ کیلووات' },
    shortDesc: { en: 'Commercial-grade string inverter with smart monitoring.', fa: 'اینورتر استرینگ تجاری با پایش هوشمند.' },
    category: 'inverters',
    manufacturer: 'Huawei',
    featured: true,
    datasheet: '/datasheets/huawei-sun2000-100ktl.pdf',
    specs: [
      { label: { en: 'Rated Power', fa: 'توان نامی' }, value: '100kW' },
      { label: { en: 'Max Efficiency', fa: 'حداکثر بازده' }, value: '98.6%' },
      { label: { en: 'MPPT Channels', fa: 'کانال‌های MPPT' }, value: '10' },
      { label: { en: 'Warranty', fa: 'گارانتی' }, value: '10 years' },
    ],
  },
  {
    slug: 'central-inverter-2mw',
    name: { en: 'Central Inverter 2MW', fa: 'اینورتر مرکزی ۲ مگاوات' },
    shortDesc: { en: 'Utility-scale central inverter for large solar farms.', fa: 'اینورتر مرکزی مقیاس بزرگ برای نیروگاه‌های خورشیدی.' },
    category: 'inverters',
    manufacturer: 'Sungrow',
    datasheet: '/datasheets/sungrow-2mwh.pdf',
    specs: [
      { label: { en: 'Rated Power', fa: 'توان نامی' }, value: '2MW' },
      { label: { en: 'Max Efficiency', fa: 'حداکثر بازده' }, value: '99.0%' },
      { label: { en: 'Input Voltage', fa: 'ولتاژ ورودی' }, value: '1500V DC' },
      { label: { en: 'Warranty', fa: 'گارانتی' }, value: '10 years' },
    ],
  },
  {
    slug: 'lifepo4-bess-100kwh',
    name: { en: 'LiFePO4 BESS 100kWh', fa: 'سیستم ذخیره‌سازی LiFePO4 ۱۰۰ کیلووات‌ساعت' },
    shortDesc: { en: 'Rack-mounted LiFePO4 battery energy storage system.', fa: 'سیستم ذخیره‌سازی انرژی باتری LiFePO4 رک‌مونت.' },
    category: 'storage',
    manufacturer: 'BYD',
    featured: true,
    datasheet: '/datasheets/byd-hvm-100.pdf',
    specs: [
      { label: { en: 'Capacity', fa: 'ظرفیت' }, value: '100kWh' },
      { label: { en: 'Chemistry', fa: 'شیمی' }, value: 'LiFePO4' },
      { label: { en: 'Cycle Life', fa: 'عمر چرخه' }, value: '6000 cycles' },
      { label: { en: 'Warranty', fa: 'گارانتی' }, value: '10 years' },
    ],
  },
  {
    slug: 'containerized-bess-2mwh',
    name: { en: 'Containerized BESS 2MWh', fa: 'سیستم ذخیره‌سازی کانتینری ۲ مگاوات‌ساعت' },
    shortDesc: { en: '20ft containerized battery energy storage solution.', fa: 'راهکار ذخیره‌سازی انرژی باتری کانتینری ۲۰ فوت.' },
    category: 'storage',
    manufacturer: 'CATL',
    datasheet: '/datasheets/catl-containerized-2mwh.pdf',
    specs: [
      { label: { en: 'Capacity', fa: 'ظرفیت' }, value: '2MWh' },
      { label: { en: 'Chemistry', fa: 'شیمی' }, value: 'LiFePO4' },
      { label: { en: 'Container Size', fa: 'اندازه کانتینر' }, value: '20ft' },
      { label: { en: 'Warranty', fa: 'گارانتی' }, value: '15 years' },
    ],
  },
];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts() {
  return products.filter((p) => p.featured);
}

export function getProductsByCategory(category: ProductCategory) {
  return products.filter((p) => p.category === category);
}

export function getAllSlugs() {
  return products.map((p) => p.slug);
}
