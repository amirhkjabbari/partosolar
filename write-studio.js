const fs = require('fs');
const content = `'use client'

import { NextStudio } from 'next-sanity/studio'
import config from '../../../sanity.config'

export default function StudioPage() {
  return <NextStudio config={config} />
}
`;
fs.writeFileSync('app/studio/[[...index]]/page.tsx', content);
console.log('page.tsx created successfully');
