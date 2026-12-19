export type ProductCategory = 'panels' | 'inverters' | 'storage' | 'electrical' | 'systems';

export const categoryLabels: Record<ProductCategory, { en: string; fa: string }> = {
  panels: { en: 'Solar Panels', fa: '??????? ???????' },
  inverters: { en: 'Inverters', fa: '?????????' },
  storage: { en: 'Battery Storage', fa: '?????????? ?????' },
  electrical: { en: 'Electrical Equipment', fa: '??????? ????????' },
  systems: { en: 'Complete Systems', fa: '????????? ????' },
};

export interface Product {
  slug: string;
  name: { en: string; fa: string };
  shortDesc?: { en: string; fa: string };
  category: ProductCategory;
  manufacturer: string;
  featured: boolean;
  datasheet?: string;
  image?: string;
  specs?: Array<{ label: { en: string; fa: string }; value: string }>;
}
