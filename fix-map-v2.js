const fs = require('fs');
let c = fs.readFileSync('app/[locale]/contact/page.tsx', 'utf-8');
let lines = c.split('\n');

// ─── 1) Find line containing cms.offices (flexible) ───
const cmsIdx = lines.findIndex(l => l.includes('cms.offices') && !l.includes('.map'));
console.log('cms.offices at line:', cmsIdx + 1);
console.log('Line content:', JSON.stringify(lines[cmsIdx]));

if (cmsIdx < 0) {
  console.log('ERROR: cms.offices not found');
  process.exit(1);
}

const indent = (lines[cmsIdx].match(/^(\s*)/) || ['', ''])[1];
lines[cmsIdx] = indent + 'cms.offices.map((office, i) => (';
console.log('1. OK: added .map((office, i) => (');

// ─── 2) Find closing ───
const sectionIdx = lines.findIndex((l, i) => i > cmsIdx && l.trim() === '</section>');
console.log('</section> at line:', sectionIdx + 1);

// Find all </div> between cmsIdx and sectionIdx
let divLines = [];
for (let i = cmsIdx; i < sectionIdx; i++) {
  if (lines[i].trim() === '</div>') divLines.push(i);
}
console.log('</div> lines:', divLines.map(n => n + 1));

// The grid container </div> should be the LAST </div> before </section>
const gridCloseIdx = divLines[divLines.length - 1];
console.log('Grid </div> at line:', gridCloseIdx + 1);

// Check line before it
const lineBefore = lines[gridCloseIdx - 1];
console.log('Line before grid close:', JSON.stringify(lineBefore));

if (!lineBefore.includes('))')) {
  const indent2 = (lines[gridCloseIdx].match(/^(\s*)/) || ['', ''])[1];
  lines.splice(gridCloseIdx, 0, indent2 + '))}');
  console.log('2. OK: added ))} before grid </div>');
} else {
  console.log('2. OK: ))} already exists');
}

fs.writeFileSync('app/[locale]/contact/page.tsx', lines.join('\n'), 'utf-8');
console.log('DONE');
