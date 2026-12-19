const fs = require('fs');
let c = fs.readFileSync('app/[locale]/contact/page.tsx', 'utf-8');

// ─── 1) Replace hardcoded offices array (handles [[{ { flag structure) ───
const arrRe = /\[\s*\{[\s\S]*?flag:\s*['"]IR['"][\s\S]*?\]\s*(?=\.map)/;
if (arrRe.test(c)) {
  c = c.replace(arrRe, 'cms.offices');
  console.log('1. OK offices array -> cms.offices');
} else {
  console.log('ERROR: offices array not found');
  process.exit(1);
}

// ─── 2) Rename map callback + fix field access ───
c = c.replace(/\.map\(\(loc,\s*i\)/, '.map((office, i)');
c = c.replace(/\{loc\.flag\}/g, '{office.flag}');
c = c.replace(/\{loc\.city\}/g, '{office.city[lang]}');
c = c.replace(/\{loc\.role\}/g, '{office.role[lang]}');
console.log('2. OK loc -> office with [lang]');

// ─── 3) Insert office details after role line ───
let lines = c.split('\n');
const roleIdx = lines.findIndex(l => l.includes('office.role[lang]}</p>'));
if (roleIdx >= 0) {
  const di = (lines[roleIdx].match(/^(\s*)/) || ['', ''])[1];
  const details = [
    di + '{office.address && office.address[lang] && (',
    di + '  <p className="text-xs text-brand-gray/50 mb-3">{office.address[lang]}</p>',
    di + ')}',
    di + '{office.phone && (',
    di + '  <a href={\'tel:\' + office.phone.replace(/\\s/g, \'\')} className="flex items-center gap-2 text-xs text-brand-gray/60 hover:text-brand-gold transition-colors mb-1"><span>📞</span><span>{office.phone}</span></a>',
    di + ')}',
    di + '{office.whatsapp && (',
    di + '  <a href={\'https://wa.me/\' + office.whatsapp.replace(/[^0-9]/g, \'\')} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs text-brand-gray/60 hover:text-green-400 transition-colors mb-1"><span>💬</span><span>{office.whatsapp}</span></a>',
    di + ')}',
    di + '{office.email && (',
    di + '  <a href={\'mailto:\' + office.email} className="flex items-center gap-2 text-xs text-brand-gray/60 hover:text-brand-gold transition-colors mb-1"><span>✉️</span><span>{office.email}</span></a>',
    di + ')}',
    di + '{office.working_hours && (',
    di + '  <p className="text-xs text-brand-gray/50 mt-3 pt-3 border-t border-white/5">{office.working_hours}</p>',
    di + ')}'
  ];
  lines.splice(roleIdx + 1, 0, ...details);
  console.log('3. OK details inserted after line ' + (roleIdx + 1));
} else {
  console.log('WARN: role line not found');
}

// ─── 4) Make main contact info (WhatsApp/Email/Phone) CMS-driven ───
c = lines.join('\n');
if (c.includes('const contactInfo = [')) {
  c = c.replace('const contactInfo = [', 'const contactInfoFallback = [');
  const fbStart = c.indexOf('const contactInfoFallback = [');
  const fbEnd = c.indexOf('];', fbStart);
  if (fbEnd > 0) {
    const insertAt = fbEnd + 2;
    c = c.slice(0, insertAt) + '\n  const contactInfo = cms.contactInfo.length ? cms.contactInfo : contactInfoFallback;' + c.slice(insertAt);
    console.log('4. OK main contact info now reads from CMS (WhatsApp editable!)');
  }
} else {
  console.log('WARN: contactInfo array not found (skipped)');
}

fs.writeFileSync('app/[locale]/contact/page.tsx', c, 'utf-8');
console.log('DONE');
