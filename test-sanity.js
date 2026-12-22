const fs = require('fs');
const matter = require('gray-matter');

// Read .env.local manually
const envContent = fs.readFileSync('.env.local', 'utf-8');
const tokenMatch = envContent.match(/SANITY_TOKEN=(.+)/);
const token = tokenMatch ? tokenMatch[1].trim().replace(/^"|"$/g, '') : '';

console.log('Token length:', token.length);
console.log('Token first 5:', token.substring(0, 5));
console.log('Token last 5:', token.substring(token.length - 5));

const projectId = 'ofn64qdk';
const dataset = 'production';
const url = `https://${projectId}.api.sanity.io/v2024-01-01/data/mutate/${dataset}`;

console.log('URL:', url);

async function test() {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    body: JSON.stringify({ mutations: [{ create: { _id: 'test-doc', _type: 'product', name: { en: 'test' } } }] })
  });
  console.log('Status:', res.status);
  const text = await res.text();
  console.log('Response:', text.substring(0, 300));
}

test();
