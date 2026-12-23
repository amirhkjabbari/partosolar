const fs = require('fs');
const path = require('path');
const env = fs.readFileSync('.env.local', 'utf8');
const m = env.match(/BLOB_READ_WRITE_TOKEN=(.+)/);
if (m) process.env.BLOB_READ_WRITE_TOKEN = m[1].trim();
async function migrate() {
  if (!process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_READ_WRITE_TOKEN.includes('YOUR_TOKEN')) {
    console.error('NO REAL TOKEN IN FILE'); return;
  }
  const { put } = await import('@vercel/blob');
  const files = [];
  function walk(dir, prefix) {
    for (const f of fs.readdirSync(dir)) {
      const fp = path.join(dir, f);
      if (fs.statSync(fp).isDirectory()) walk(fp, prefix + f + '/');
      else if (/\.(md|json)$/.test(f)) files.push(prefix + f);
    }
  }
  walk(path.join(process.cwd(), 'lib/data'), 'data/');
  let n = 0;
  for (const rel of files) {
    const content = fs.readFileSync(path.join(process.cwd(), rel), 'utf-8');
    await put(rel, content, { access: 'public', allowOverwrite: true });
    console.log('OK ' + rel); n++;
  }
  console.log('MIGRATED ' + n + ' files');
}
migrate().catch(e => console.error(e));