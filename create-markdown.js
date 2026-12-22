const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const pages = {
  'about': {
    title_en: 'About Us',
    title_fa: 'درباره ما',
    subtitle_en: 'Leading the solar energy revolution',
    subtitle_fa: 'پیشگام در انقلاب انرژی خورشیدی',
    body_en: 'Partosolar is an international company...',
    body_fa: 'پارتوسولار یک شرکت بین‌المللی است...'
  },
  'epc': {
    title_en: 'EPC Services',
    title_fa: 'خدمات EPC',
    subtitle_en: 'Engineering, Procurement, Construction',
    subtitle_fa: 'مهندسی، تدارکات، ساخت',
    body_en: 'Complete EPC solutions...',
    body_fa: 'راهکارهای کامل EPC...'
  },
  'home': {
    hero_title_en: 'Engineering Energy, Building the Future',
    hero_title_fa: 'مهندسی انرژی، ساختن آینده',
    hero_subtitle_en: 'International solar energy technology company',
    hero_subtitle_fa: 'شرکت بین‌المللی فناوری انرژی خورشیدی'
  }
};

Object.entries(pages).forEach(([slug, data]) => {
  const dir = path.join(process.cwd(), 'lib', 'data', slug);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, slug + '.md');
  if (!fs.existsSync(file)) {
    fs.writeFileSync(file, matter.stringify('\n', data), 'utf-8');
    console.log('✅ Created: ' + slug + '.md');
  } else {
    console.log('⏭️  Exists: ' + slug + '.md');
  }
});

console.log('\nDONE');
