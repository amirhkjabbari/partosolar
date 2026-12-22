const fs = require('fs');
const matter = require('gray-matter');

// Read .env.local manually
const envContent = fs.readFileSync('.env.local', 'utf-8');
const tokenMatch = envContent.match(/SANITY_TOKEN=(.+)/);
const token = tokenMatch ? tokenMatch[1].trim() : '';

if (!token) {
  console.log('ERROR: SANITY_TOKEN not found in .env.local');
  process.exit(1);
}
console.log('Token found (first 10 chars):', token.substring(0, 10) + '...');

// Read contact.md
const raw = fs.readFileSync('lib/data/contact/contact.md', 'utf-8');
const { data } = matter(raw);

const projectId = 'ofn64qdk';
const dataset = 'production';
const url = `https://${projectId}.api.sanity.io/v2021-10-21/data/mutate/${dataset}`;

const doc = {
  _id: 'contact-page',
  _type: 'contactPage',
  hero_title_en: data.hero_title_en || '',
  hero_title_fa: data.hero_title_fa || '',
  hero_subtitle_en: data.hero_subtitle_en || '',
  hero_subtitle_fa: data.hero_subtitle_fa || '',
  contact_info: (data.contact_info || []).map(i => ({
    _key: Math.random().toString(36).substr(2, 9),
    icon: i.icon || '',
    label_en: i.label_en || '',
    label_fa: i.label_fa || '',
    value_en: i.value_en || '',
    value_fa: i.value_fa || '',
    href: i.href || ''
  })),
  offices: (data.offices || []).map(o => ({
    _key: Math.random().toString(36).substr(2, 9),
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
  }))
};

async function run() {
  // Delete existing
  const delRes = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    body: JSON.stringify({ mutations: [{ delete: { id: 'contact-page' } }] })
  });
  const delJ = await delRes.json();
  console.log('Delete response:', delJ.error || 'OK');

  // Create new
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    body: JSON.stringify({ mutations: [{ create: doc }] })
  });
  const j = await res.json();
  if (j.error) {
    console.log('ERROR:', JSON.stringify(j.error, null, 2));
    process.exit(1);
  }
  console.log('SUCCESS: contact-page created in Sanity');
}

run();
