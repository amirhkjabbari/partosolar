const fs = require('fs');
let c = fs.readFileSync('app/[locale]/contact/page.tsx', 'utf-8');
let lines = c.split('\n');

const irIdx = lines.findIndex(l => l.includes("{ flag: 'IR'"));
const cnIdx = lines.findIndex(l => l.includes("{ flag: 'CN'"));
console.log('IR line:', irIdx + 1, '| CN line:', cnIdx + 1);
if (irIdx < 0 || cnIdx < 0) { console.log('ERROR: offices not found'); process.exit(1); }

const mapLine = lines[cnIdx + 1];
const indent = (mapLine.match(/^(\s*)/) || ['', ''])[1];

lines.splice(irIdx - 1, cnIdx - irIdx + 3, indent + 'cms.offices.map((office, i) => (');
console.log('1. OK array -> cms.offices.map');

c = lines.join('\n');
c = c.replace(/\{loc\.flag\}/g, '{office.flag}');
c = c.replace(/\{loc\.city\}/g, '{office.city[lang]}');
c = c.replace(/\{loc\.role\}/g, '{office.role[lang]}');
console.log('2. OK loc.* -> office.*');

lines = c.split('\n');
const roleIdx = lines.findIndex(l => l.includes('{office.role[lang]}</p>'));
console.log('role line:', roleIdx + 1);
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
  console.log('3. OK detail fields inserted');
} else {
  console.log('WARN: role line not found');
}

fs.writeFileSync('app/[locale]/contact/page.tsx', lines.join('\n'), 'utf-8');
console.log('DONE');
