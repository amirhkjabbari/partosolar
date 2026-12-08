export type ProductCategory = 'panels' | 'inverters' | 'storage' | 'electrical' | 'systems';

export interface Product {
  slug: string;
  name: { en: string; fa: string };
  category: ProductCategory;
  shortDesc: { en: string; fa: string };
  manufacturer: string;
  image: string;
  specs: { label: { en: string; fa: string }; value: string }[];
  datasheet?: string;
  featured?: boolean;
}

export const products: Product[] = [
  {
    slug: 'topcon-n-type-580w',
    name: { en: 'N-Type TOPCon 580W Module', fa: 'ماژول N-Type TOPCon ۵۸۰ وات' },
    category: 'panels',
    shortDesc: {
      en: 'High-efficiency bifacial N-type TOPCon module for utility-scale installations.',
      fa: 'ماژول دوطرفه N-Type TOPCon با بازدهی بالا برای نیروگاه‌های مقیاس یوتیلیتی.',
    },
    manufacturer: 'Tier-1 Manufacturer (Demo)',
    image: '/images/products/panel-topcon.jpg',
    specs: [
      { label: { en: 'Peak Power', fa: 'توان پیک' }, value: '580 W' },
      { label: { en: 'Efficiency', fa: 'بازدهی' }, value: '22.1%' },
      { label: { en: 'Cell Type', fa: 'نوع سلول' }, value: 'N-Type TOPCon 182mm' },
      { label: { en: 'Dimensions', fa: 'ابعاد' }, value: '2278 × 1134 × 30 mm' },
    ],
    featured: true,
  },
  {
    slug: 'bifacial-620w',
    name: { en: 'Bifacial HJT 620W Module', fa: 'ماژول دوطرفه HJT ۶۲۰ وات' },
    category: 'panels',
    shortDesc: {
      en: 'Premium heterojunction bifacial module with exceptional bifaciality.',
      fa: 'ماژول دوطرفه هتروجانکشن پریمیوم با ضریب دوطرفه استثنایی.',
    },
    manufacturer: 'Tier-1 Manufacturer (Demo)',
    image: '/images/products/panel-hjt.jpg',
    specs: [
      { label: { en: 'Peak Power', fa: 'توان پیک' }, value: '620 W' },
      { label: { en: 'Bifaciality', fa: 'ضریب دوطرفه' }, value: '≥90%' },
      { label: { en: 'Temperature Coeff.', fa: 'ضریب دمایی' }, value: '-0.25%/°C' },
    ],
  },
  {
    slug: 'string-inverter-100kw',
    name: { en: '100kW String Inverter', fa: 'اینورتر استرینگی ۱۰۰ کیلووات' },
    category: 'inverters',
    shortDesc: {
      en: 'High-power string inverter with multiple MPPTs for commercial & utility applications.',
      fa: 'اینورتر استرینگی پرقدرت با MPPTهای متعدد برای کاربردهای تجاری و یوتیلیتی.',
    },
    manufacturer: 'Inverter Specialist (Demo)',
    image: '/images/products/inverter-100kw.jpg',
    specs: [
      { label: { en: 'Rated Power', fa: 'توان نامی' }, value: '100 kW' },
      { label: { en: 'Max Efficiency', fa: 'حداکثر بازدهی' }, value: '99.0%' },
      { label: { en: 'MPPTs', fa: 'تعداد MPPT' }, value: '10' },
      { label: { en: 'Protection', fa: 'حفاظت' }, value: 'IP66 / C5' },
    ],
    featured: true,
  },
  {
    slug: 'central-inverter-3mw',
    name: { en: '3MW Central Inverter', fa: 'اینورتر مرکزی ۳ مگاوات' },
    category: 'inverters',
    shortDesc: {
      en: 'Utility-scale central inverter designed for large ground-mounted PV plants.',
      fa: 'اینورتر مرکزی مقیاس یوتیلیتی طراحی‌شده برای نیروگاه‌های بزرگ زمینی.',
    },
    manufacturer: 'Inverter Specialist (Demo)',
    image: '/images/products/inverter-3mw.jpg',
    specs: [
      { label: { en: 'Rated Power', fa: 'توان نامی' }, value: '3 MW' },
      { label: { en: 'Topology', fa: 'توپولوژی' }, value: 'Central' },
      { label: { en: 'Cooling', fa: 'خنک‌کننده' }, value: 'Smart Air' },
    ],
  },
  {
    slug: 'lifepo4-rack-100kwh',
    name: { en: 'LiFePO₄ Rack 100kWh', fa: 'رک باتری LiFePO₄ ۱۰۰ کیلووات‌ساعت' },
    category: 'storage',
    shortDesc: {
      en: 'Industrial lithium iron phosphate battery rack with integrated BMS.',
      fa: 'رک باتری لیتیوم آهن فسفات صنعتی با BMS یکپارچه.',
    },
    manufacturer: 'Storage Manufacturer (Demo)',
    image: '/images/products/bess-rack.jpg',
    specs: [
      { label: { en: 'Capacity', fa: 'ظرفیت' }, value: '100 kWh' },
      { label: { en: 'Chemistry', fa: 'شیمی' }, value: 'LiFePO₄' },
      { label: { en: 'Cycles', fa: 'تعداد سیکل' }, value: '≥6000 @ 80% DoD' },
    ],
    featured: true,
  },
  {
    slug: 'containerized-bess-2mw',
    name: { en: 'Containerized BESS 2MW/4MWh', fa: 'سیستم BESS کانتینری ۲MW/4MWh' },
    category: 'storage',
    shortDesc: {
      en: 'Turnkey 20ft containerized battery energy storage system.',
      fa: 'سیستم ذخیره‌سازی انرژی باتری کانتینری ۲۰ فوت یکپارچه.',
    },
    manufacturer: 'Storage Manufacturer (Demo)',
    image: '/images/products/bess-container.jpg',
    specs: [
      { label: { en: 'Power', fa: 'توان' }, value: '2 MW' },
      { label: { en: 'Energy', fa: 'انرژی' }, value: '4 MWh' },
      { label: { en: 'Form Factor', fa: 'فرم' }, value: '20ft Container' },
    ],
  },
  {
    slug: 'power-transformer-5mva',
    name: { en: '5MVA Power Transformer', fa: 'ترانسفورماتور قدرت ۵ MVA' },
    category: 'electrical',
    shortDesc: {
      en: 'Oil-immersed power transformer for medium-voltage grid connection.',
      fa: 'ترانسفورماتور قدرت روغنی برای اتصال به شبکه فشار متوسط.',
    },
    manufacturer: 'Transformer Manufacturer (Demo)',
    image: '/images/products/transformer.jpg',
    specs: [
      { label: { en: 'Rating', fa: 'ظرفیت' }, value: '5 MVA' },
      { label: { en: 'Voltage', fa: 'ولتاژ' }, value: '33/0.8 kV' },
      { label: { en: 'Cooling', fa: 'خنک‌کننده' }, value: 'ONAN/ONAF' },
    ],
  },
  {
    slug: 'utility-solar-plant-10mw',
    name: { en: '10MW Utility Solar Plant (EPC)', fa: 'نیروگاه خورشیدی ۱۰ مگاوات (EPC)' },
    category: 'systems',
    shortDesc: {
      en: 'Complete turnkey utility-scale solar PV plant design and construction.',
      fa: 'طراحی و ساخت یکپارچه نیروگاه خورشیدی مقیاس یوتیلیتی.',
    },
    manufacturer: 'PARTOSOLAR EPC',
    image: '/images/products/system-utility.jpg',
    specs: [
      { label: { en: 'Capacity', fa: 'ظرفیت' }, value: '10 MWac' },
      { label: { en: 'Delivery', fa: 'تحویل' }, value: 'Turnkey EPC' },
      { label: { en: 'Warranty', fa: 'گارانتی' }, value: '25-year performance' },
    ],
    featured: true,
  },
];

export const categoryLabels: Record<ProductCategory, { en: string; fa: string }> = {
  panels: { en: 'Solar Panels', fa: 'پنل‌های خورشیدی' },
  inverters: { en: 'Solar Inverters', fa: 'اینورترهای خورشیدی' },
  storage: { en: 'Battery Storage', fa: 'ذخیره‌سازی باتری' },
  electrical: { en: 'Electrical Equipment', fa: 'تجهیزات الکتریکی' },
  systems: { en: 'Complete Systems', fa: 'سیستم‌های کامل' },
};

export const getProductBySlug = (slug: string) =>
  products.find((p) => p.slug === slug);