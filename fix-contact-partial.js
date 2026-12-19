const fs = require('fs');
let c = fs.readFileSync('app/[locale]/contact/page.tsx', 'utf-8');

// ─── 1) Replace hardcoded offices array with CMS data ───
const hardcodedOffices = /\{ flag: 'IR', city: lang === 'en' \? 'Tehran' : 'تهران', role: lang === 'en' \? 'HQ & Engineering' : '[^}]+\},\s*\{ flag: 'AE', city: lang === 'en' \? 'Dubai' : 'دبی', role: lang === 'en' \? 'Middle East Operations' : '[^}]+\},\s*\{ flag: 'CN', city: lang === 'en' \? 'Shanghai' : 'شانگهای', role: lang === 'en' \? 'Procurement & Logistics' : '[^}]+\}/;

if (hardcodedOffices.test(c)) {
  c = c.replace(hardcodedOffices, "...cms.offices");
  console.log('1. OK hardcoded offices replaced with CMS data');
} else {
  console.log('WARN: hardcoded offices not found');
}

// ─── 2) Replace office card rendering ───
const oldCard = /\{flag: 'IR', city: lang === 'en' \? 'Tehran' : 'تهران', role: lang === 'en' \? 'HQ & Engineering' : '[^}]+\}/;
// This is complex, let's use a simpler approach

fs.writeFileSync('app/[locale]/contact/page.tsx', c, 'utf-8');
console.log('DONE - partial update');
