import { NextResponse } from 'next/server';
import fs from "@/lib/fs";
import path from 'path';

export function GET() {
  const htmlPath = path.join(process.cwd(), 'public', 'admin', 'index.html');
  const html = fs.readFileSync(htmlPath, 'utf-8');
  return new NextResponse(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store, no-cache, must-revalidate'
    },
  });
}
