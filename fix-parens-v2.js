const fs = require('fs');
let c = fs.readFileSync('app/[locale]/contact/page.tsx', 'utf-8');
let lines = c.split('\n');

// Fix line 178 (index 177) - remove \r and fix )))
if (lines[177].includes(')))')) {
  lines[177] = lines[177].replace(/\)\)\)/g, '))').replace(/\r/g, '');
  console.log('1. OK line 178: ))) -> ))');
} else {
  console.log('Line 178:', JSON.stringify(lines[177]));
}

// Verify line 181 (index 180)
if (lines[180].trim() === ')') {
  console.log('2. OK line 181 already fixed');
} else if (lines[180].includes('))')) {
  lines[180] = lines[180].replace(/\)\)/g, ')').replace(/\r/g, '');
  console.log('2. OK line 181: )) -> )');
}

// Remove all \r from file to prevent future issues
c = lines.join('\n').replace(/\r/g, '');
fs.writeFileSync('app/[locale]/contact/page.tsx', c, 'utf-8');
console.log('DONE (also removed all \\r from file)');
