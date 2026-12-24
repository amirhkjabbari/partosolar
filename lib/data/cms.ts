import { readFile, readDir, isProd } from '@/lib/gh-store';
import path from 'node:path';
import matter from 'gray-matter';

export interface ContactData {
  heroTitle: { en: string; fa: string };
  heroSubtitle: { en: string; fa: string };
  heroImage?: string;
  contactInfo: Array<{
    icon: string;
    label: { en: string; fa: string };
    value: { en: string; fa: string };
    href?: string;
  }>;
  offices: Array<{
    flag: string;
    city_en: string;
    city_fa: string;
    role_en: string;
    role_fa: string;
    address_en: string;
    address_fa: string;
    phone: string;
    whatsapp: string;
    email: string;
    working_hours: string;
  }>;
}

export interface Product {
  slug: string;
  name: { en: string; fa: string };
  shortDesc: { en: string; fa: string };
  category: string;
  manufacturer: string;
  featured: boolean;
  image: string;
}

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
  status: string;
  image: string;
}

function parseContact(raw: string): ContactData {
  const { data } = matter(raw);
  return {
    heroTitle: {
      en: data.hero_title_en || 'Get in Touch',
      fa: data.hero_title_fa || 'تماس با ما'
    },
    heroSubtitle: {
      en: (data.hero_subtitle_en || '').trim(),
      fa: (data.hero_subtitle_fa || '').trim()
    },
    heroImage: data.hero_image || undefined,
    contactInfo: Array.isArray(data.contact_info) ? data.contact_info.map((i: any) => ({
      icon: i.icon || 'Mail',
      label: { en: i.label_en || '', fa: i.label_fa || '' },
      value: { en: i.value_en || '', fa: i.value_fa || '' },
      href: i.href || undefined
    })) : [],
    offices: Array.isArray(data.offices) ? data.offices.map((o: any) => ({
      flag: o.flag || '',
      city_en: o.city_en || '',
      city_fa: o.city_fa || '',
      role_en: o.role_en || '',
      role_fa: o.role_fa || '',
      address_en: o.address_en || '',
      address_fa: o.address_fa || '',
      phone: o.phone || '',
      whatsapp: o.whatsapp || '',
      email: o.email || '',
      working_hours: o.working_hours || ''
    })) : []
  };
}

function parseProduct(raw: string, slug: string): Product {
  const { data } = matter(raw);
  return {
    slug: data.slug || slug,
    name: { en: data.name_en || '', fa: data.name_fa || '' },
    shortDesc: { en: (data.short_desc_en || '').trim(), fa: (data.short_desc_fa || '').trim() },
    category: data.category || '',
    manufacturer: data.manufacturer || '',
    featured: data.featured || false,
    image: data.image || ''
  };
}

function parseProject(raw: string, slug: string): Project {
  const { data } = matter(raw);
  return {
    slug: data.slug || slug,
    name: { en: data.name_en || '', fa: data.name_fa || '' },
    title: { en: data.title_en || '', fa: data.title_fa || '' },
    location: { en: data.location_en || '', fa: data.location_fa || '' },
    country: { en: data.country_en || '', fa: data.country_fa || '' },
    capacity: data.capacity || '',
    type: { en: data.type_en || '', fa: data.type_fa || '' },
    technology: { en: data.technology_en || '', fa: data.technology_fa || '' },
    year: data.year || 0,
    description: { en: data.desc_en || '', fa: data.desc_fa || '' },
    status: data.status || '',
    image: data.image || ''
  };
}

export async function getContactData(): Promise<ContactData> {
  const filePath = path.join(process.cwd(), 'lib', 'data', 'contact', 'contact.md');
  try {
    const raw = await readFile(filePath);
    return parseContact(raw);
  } catch {
    return {
      heroTitle: { en: 'Get in Touch', fa: 'تماس با ما' },
      heroSubtitle: { en: '', fa: '' },
      contactInfo: [],
      offices: []
    };
  }
}

export async function getProducts(): Promise<Product[]> {
  const dir = path.join(process.cwd(), 'lib', 'data', 'products');
  try {
    const files = await readDir(dir);
    const mdFiles = files.filter((f: string) => f.endsWith('.md'));
    const results = await Promise.all(mdFiles.map(async (f: string) => {
      const raw = await readFile(path.join(dir, f));
      return parseProduct(raw, f.replace('.md', ''));
    }));
    return results;
  } catch {
    return [];
  }
}

export async function getProjects(): Promise<Project[]> {
  const dir = path.join(process.cwd(), 'lib', 'data', 'projects');
  try {
    const files = await readDir(dir);
    const mdFiles = files.filter((f: string) => f.endsWith('.md'));
    const results = await Promise.all(mdFiles.map(async (f: string) => {
      const raw = await readFile(path.join(dir, f));
      return parseProject(raw, f.replace('.md', ''));
    }));
    return results;
  } catch {
    return [];
  }
}
