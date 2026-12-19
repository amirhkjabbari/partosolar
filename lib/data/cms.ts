import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import type { Product, ProductCategory } from './products';
import type { Project, ProjectStatus } from './projects';

const productsDir = path.join(process.cwd(), 'lib', 'data', 'products');
const projectsDir = path.join(process.cwd(), 'lib', 'data', 'projects');

function normalizeSlug(s: string): string {
  let out = (s || '').toLowerCase().trim();
  out = out.replace(/ /g, '-');
  out = out.replace(/[^a-z0-9-]/g, '');
  return out;
}

export function getProducts(): Product[] {
  if (!fs.existsSync(productsDir)) return [];
  const files = fs.readdirSync(productsDir).filter(f => f.endsWith('.md'));
  return files.map(file => {
    const { data } = matter(fs.readFileSync(path.join(productsDir, file), 'utf-8'));
    return {
      slug: normalizeSlug(data.slug || file.replace('.md', '')),
      name: { en: (data.name_en || '').trim(), fa: (data.name_fa || '').trim() },
      shortDesc: { en: (data.short_desc_en || data.name_en || '').trim(), fa: (data.short_desc_fa || data.name_fa || '').trim() },
      category: (data.category || 'panels') as ProductCategory,
      manufacturer: data.manufacturer || '',
      featured: data.featured || false,
      datasheet: data.datasheet || undefined,
      image: data.image || undefined,
      specs: Array.isArray(data.specs) ? data.specs.map((s: any) => ({ label: { en: s.label_en || '', fa: s.label_fa || '' }, value: s.value || '' })) : [],
    };
  });
}

export function getProjects(): Project[] {
  if (!fs.existsSync(projectsDir)) return [];
  const files = fs.readdirSync(projectsDir).filter(f => f.endsWith('.md'));
  return files.map(file => {
    const { data } = matter(fs.readFileSync(path.join(projectsDir, file), 'utf-8'));
    return {
      slug: normalizeSlug(data.slug || file.replace('.md', '')),
      name: { en: (data.name_en || '').trim(), fa: (data.name_fa || '').trim() },
      title: { en: (data.title_en || data.name_en || '').trim(), fa: (data.title_fa || data.name_fa || '').trim() },
      location: { en: (data.location_en || '').trim(), fa: (data.location_fa || '').trim() },
      country: { en: (data.country_en || '').trim(), fa: (data.country_fa || '').trim() },
      capacity: data.capacity || '',
      type: { en: (data.type_en || '').trim(), fa: (data.type_fa || '').trim() },
      technology: { en: (data.technology_en || '').trim(), fa: (data.technology_fa || '').trim() },
      year: data.year || 0,
      description: { en: (data.desc_en || '').trim(), fa: (data.desc_fa || '').trim() },
      status: (data.status || 'planned') as ProjectStatus,
      image: data.image || undefined,
    };
  });
}

export function getProductBySlug(slug: string): Product | null {
  return getProducts().find(p => p.slug === normalizeSlug(slug)) || null;
}

export function getProjectBySlug(slug: string): Project | null {
  return getProjects().find(p => p.slug === normalizeSlug(slug)) || null;
}

export interface ContactInfo { icon: string; label: { en: string; fa: string }; value: { en: string; fa: string }; href?: string; }
export interface Office {
  flag: string;
  city: { en: string; fa: string };
  role: { en: string; fa: string };
  address?: { en: string; fa: string };
  phone?: string;
  whatsapp?: string;
  email?: string;
  working_hours?: string;
}

export function getContactData(): ContactData {
  const filePath = path.join(process.cwd(), 'lib', 'data', 'contact', 'contact.md');
  if (!fs.existsSync(filePath)) return { heroTitle: { en: 'Get in Touch', fa: '???? ?? ??' }, heroSubtitle: { en: '', fa: '' }, contactInfo: [], offices: [] };
  const { data } = matter(fs.readFileSync(filePath, 'utf-8'));
  return {
    heroTitle: { en: (data.hero_title_en || '').trim(), fa: (data.hero_title_fa || '').trim() },
    heroSubtitle: { en: (data.hero_subtitle_en || '').trim(), fa: (data.hero_subtitle_fa || '').trim() },
    heroImage: data.hero_image || undefined,
    contactInfo: Array.isArray(data.contact_info) ? data.contact_info.map((i: any) => ({ icon: i.icon || 'Mail', label: { en: i.label_en || '', fa: i.label_fa || '' }, value: { en: i.value_en || '', fa: i.value_fa || '' }, href: i.href || undefined })) : [],
    offices: Array.isArray(data.offices) ? data.offices.map((o: any) => ({
      flag: o.flag || '',
      city: { en: o.city_en || '', fa: o.city_fa || '' },
      role: { en: o.role_en || '', fa: o.role_fa || '' },
      address: { en: o.address_en || '', fa: o.address_fa || '' },
      phone: o.phone || '',
      whatsapp: o.whatsapp || '',
      email: o.email || '',
      working_hours: o.working_hours || ''
    })) : []
  };
}
