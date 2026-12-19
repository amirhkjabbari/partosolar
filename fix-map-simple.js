const fs = require('fs');
let c = fs.readFileSync('app/[locale]/contact/page.tsx', 'utf-8');
let lines = c.split('\n');

// ─── 1) Find "cms.offices" line and add .map ───
const cmsIdx = lines.findIndex(l => l.trim() === 'cms.offices');
console.log('cms.offices at line:', cmsIdx + 1);

if (cmsIdx < 0) {
  console.log('ERROR: cms.offices not found');
  process.exit(1);
}

const indent = (lines[cmsIdx].match(/^(\s*)/) || ['', ''])[1];
lines[cmsIdx] = indent + 'cms.offices.map((office, i) => (';
console.log('1. OK: cms.offices -> cms.offices.map((office, i) => (');

// ─── 2) Find the closing of the map callback ───
// After the last </div> of the card, we need ))} to close .map((office, i) => ( ... )
// The structure should be:
//   </div>  ← closes card
// ))}       ← closes .map callback
// </div>    ← closes grid container
// </section>

// Find </section>
const sectionIdx = lines.findIndex((l, i) => i > cmsIdx && l.trim() === '</section>');
console.log('</section> at line:', sectionIdx + 1);

// Find the </div> right before </section> (that's the grid container closing)
const gridCloseIdx = lines.findIndex((l, i) => i > cmsIdx && i < sectionIdx && l.trim() === '</div>');
console.log('Grid </div> at line:', gridCloseIdx + 1);

// Check if line before gridCloseIdx already has ))}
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
