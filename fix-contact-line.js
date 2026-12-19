const fs = require('fs');
let c = fs.readFileSync('app/[locale]/contact/page.tsx', 'utf-8');
let lines = c.split('\n');

// ─── Find exact lines ───
const irLine = lines.findIndex(l => l.includes("{ flag: 'IR'"));
const mapLine = lines.findIndex(l => l.includes('.map((loc, i)'));
console.log('IR at line:', irLine + 1, '| map at line:', mapLine + 1);

if (irLine < 0 || mapLine < 0) {
  console.log('ERROR: offices not found');
  process.exit(1);
}

// ─── Find the [ before IR ───
let arrayStart = irLine;
while (arrayStart > 0 && !lines[arrayStart].trim().startsWith('[') && !lines[arrayStart].includes('[')) {
  arrayStart--;
}
// Check if [ is on same line as IR or previous line
if (!lines[arrayStart].includes('[')) {
  // [ might be on a line by itself before irLine
  for (let i = irLine - 1; i >= 0; i--) {
    if (lines[i].includes('[')) { arrayStart = i; break; }
  }
}
console.log('Array starts at line:', arrayStart + 1);

// ─── Replace array content with cms.offices ───
const indent = (lines[arrayStart].match(/^(\s*)/) || ['', ''])[1];
lines.splice(arrayStart, mapLine - arrayStart + 1, indent + 'cms.offices');
console.log('1. OK array -> cms.offices');

// ─── Fix loc -> office ───
c = lines.join('\n');
c = c.replace(/\.map\(\(loc,\s*i\)/, '.map((office, i)');
c = c.replace(/\{loc\.flag\}/g, '{office.flag}');
c = c.replace(/\{loc\.city\}/g, '{office.city[lang]}');
c = c.replace(/\{loc\.role\}/g, '{office.role[lang]}');
console.log('2. OK loc -> office');

// ─── Insert details after role line ───
lines = c.split('\n');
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
