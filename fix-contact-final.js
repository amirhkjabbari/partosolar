const fs = require('fs');
let c = fs.readFileSync('app/[locale]/contact/page.tsx', 'utf-8');

// ─── Diagnostics: show exact bytes of flag lines ───
c.split('\n').forEach((l, i) => {
  if (/flag/.test(l)) console.log('DIAG ' + (i + 1) + ': ' + JSON.stringify(l.trim().slice(0, 70)));
});

// ─── 1) Replace hardcoded array with cms.offices (flexible regex) ───
const arrRe = /\[\s*\{\s*flag:\s*['"]IR['"][\s\S]*?\]\s*(?=\.map)/;
if (!arrRe.test(c)) { console.log('ERROR: array not found'); process.exit(1); }
c = c.replace(arrRe, 'cms.offices');
console.log('1. OK array -> cms.offices');

// ─── 2) Rename map callback loc -> office ───
c = c.replace(/\.map\(\(loc,\s*i\)/, '.map((office, i)');
c = c.replace(/\{loc\.flag\}/g, '{office.flag}');
c = c.replace(/\{loc\.city\}/g, '{office.city[lang]}');
c = c.replace(/\{loc\.role\}/g, '{office.role[lang]}');
console.log('2. OK loc -> office');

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

fs.writeFileSync('app/[locale]/contact/page.tsx', lines.join('\n'), 'utf-8');
console.log('DONE');
