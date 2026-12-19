import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const FILE = path.join(process.cwd(), 'lib', 'data', 'contact', 'contact.md');

export async function GET() {
  try {
    const raw = fs.readFileSync(FILE, 'utf-8');
    const { data } = matter(raw);
    return NextResponse.json({ data });
  } catch {
    return NextResponse.json({ data: {} });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { data } = await req.json();
    const out = matter.stringify('', data);
    fs.writeFileSync(FILE, out, 'utf-8');
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
