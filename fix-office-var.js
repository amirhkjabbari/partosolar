const fs = require('fs');
let c = fs.readFileSync('app/[locale]/contact/page.tsx', 'utf-8');

// Fix map parameter
if (c.includes('.map((loc, i)')) {
  c = c.replace('.map((loc, i)', '.map((office, i)');
  console.log('OK: .map((loc, i) -> .map((office, i)');
} else {
  console.log('WARN: .map((loc, i) not found');
}

// Also fix any remaining loc. references
c = c.replace(/\bloc\.flag\b/g, 'office.flag');
c = c.replace(/\bloc\.city\b/g, 'office.city[lang]');
c = c.replace(/\bloc\.role\b/g, 'office.role[lang]');
console.log('OK: all loc.* -> office.*');

fs.writeFileSync('app/[locale]/contact/page.tsx', c, 'utf-8');
console.log('DONE');
