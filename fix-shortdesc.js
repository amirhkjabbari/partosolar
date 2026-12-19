const fs = require('fs');
let c = fs.readFileSync('app/[locale]/products/[slug]/page.tsx', 'utf-8').replace(/\r/g, '');

// Fix: add optional chaining + fallback
c = c.replace(
  "description: product.shortDesc[params.locale as 'en' | 'fa']",
  "description: product.shortDesc?.[params.locale as 'en' | 'fa'] || ''"
);
console.log('OK: shortDesc fixed');

fs.writeFileSync('app/[locale]/products/[slug]/page.tsx', c, 'utf-8');
console.log('DONE');
