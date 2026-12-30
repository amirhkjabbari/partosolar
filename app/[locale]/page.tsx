import path from "path";
import fs from "@/lib/fs";
import matter from 'gray-matter';
import { getDictionary } from '@/lib/i18n/get-dictionary';
import type { Locale } from '@/lib/i18n/config';
import { getProducts, getProjects } from '@/lib/data/cms';
import type { Metadata } from 'next';
import DefaultHome from './page-default';
import V2Home from './page-v2';

async function getSiteSettings() {
  try {
    const q = encodeURIComponent('*[_type == "siteSettings"][0]');
    const res = await fetch('https://kokl0hfk.api.sanity.io/v2024-01-01/data/query/production?query=' + q, { cache: 'no-store' });
    const json = await res.json();
    return json.result;
  } catch (e) { return null; }
}

interface Props {
  params: { locale: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return {
    title: 'PARTOSOLAR — POWERING TOMORROW',
    description: 'International solar energy technology and EPC company.',
  };
}

export default async function HomePage({ params }: Props) {
  const settings = await getSiteSettings();
  const useV2 = settings?.force_default_home === false;

  if (useV2) {
    return <V2Home params={params} />;
  }

  return <DefaultHome params={params} />;
}
