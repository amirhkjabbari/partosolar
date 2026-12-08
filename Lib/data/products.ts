export type ProductCategory = 'panels' | 'inverters' | 'storage' | 'electrical' | 'systems';

export interface Product {
  slug: string;
  name: { en: string; fa: string };
  shortDesc: { en: string; fa: string };
  category: ProductCategory;
  manufacturer: string;
  featured?: boolean;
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
  },
  {
    slug: 'topcon-bifacial-580w',
    name: { en: 'TOPCon Bifacial 580W', fa: 'پنل دوطرفه TOPCon ۵۸۰ وات' },
    shortDesc: { en: 'Bifacial TOPCon technology for maximum energy yield.', fa: 'فناوری دوطرفه TOPCon برای حداکثر بازده انرژی.' },
    category: 'panels',
    manufacturer: 'JinkoSolar',
  },
  {
    slug: 'string-inverter-100kw',
    name: { en: 'String Inverter 100kW', fa: 'اینورتر استرینگ ۱۰۰ کیلووات' },
    shortDesc: { en: 'Commercial-grade string inverter with smart monitoring.', fa: 'اینورتر استرینگ تجاری با پایش هوشمند.' },
    category: 'inverters',
    manufacturer: 'Huawei',
    featured: true,
  },
  {
    slug: 'central-inverter-2mw',
    name: { en: 'Central Inverter 2MW', fa: 'اینورتر مرکزی ۲ مگاوات' },
    shortDesc: { en: 'Utility-scale central inverter for large solar farms.', fa: 'اینورتر مرکزی مقیاس بزرگ برای نیروگاه‌های خورشیدی.' },
    category: 'inverters',
    manufacturer: 'Sungrow',
  },
  {
    slug: 'lifepo4-bess-100kwh',
    name: { en: 'LiFePO4 BESS 100kWh', fa: 'سیستم ذخیره‌سازی LiFePO4 ۱۰۰ کیلووات‌ساعت' },
    shortDesc: { en: 'Rack-mounted LiFePO4 battery energy storage system.', fa: 'سیستم ذخیره‌سازی انرژی باتری LiFePO4 رک‌مونت.' },
    category: 'storage',
    manufacturer: 'BYD',
    featured: true,
  },
  {
    slug: 'containerized-bess-2mwh',
    name: { en: 'Containerized BESS 2MWh', fa: 'سیستم ذخیره‌سازی کانتینری ۲ مگاوات‌ساعت' },
    shortDesc: { en: '20ft containerized battery energy storage solution.', fa: 'راهکار ذخیره‌سازی انرژی باتری کانتینری ۲۰ فوت.' },
    category: 'storage',
    manufacturer: 'CATL',
  },
];
