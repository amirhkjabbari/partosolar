import { NextResponse } from "next/server";
import fs from "@/lib/fs";
import { saveFile, removeFile, isProd } from '@/lib/gh-store';
import path from "path";
import matter from "gray-matter";

const PRODUCTS_DIR = path.join(process.cwd(), "lib", "data", "products");

export async function GET() {
  try {
    if (!fs.existsSync(PRODUCTS_DIR)) if (!isProd) fs.mkdirSync(PRODUCTS_DIR, { recursive: true });
    const files = fs.readdirSync(PRODUCTS_DIR).filter((f: string) => f.endsWith(".md"));
    const products = files.map((file: string) => {
      const { data, content } = matter(fs.readFileSync(path.join(PRODUCTS_DIR, file), "utf-8"));
      return { id: file.replace(".md", ""), ...data, content };
    });
    await fs.flush(); await fs.flush(); return NextResponse.json({ products });
  } catch (e: any) {
    await fs.flush(); await fs.flush(); return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, slug, description, category, images, specs, featured } = body;
    if (!name || !slug) await fs.flush(); await fs.flush(); return NextResponse.json({ error: "Name and slug required" }, { status: 400 });
    const file = path.join(PRODUCTS_DIR, slug + ".md");
    const data = { name, slug, description, category, images: images || [], specs: specs || [], featured: featured || false };
    await saveFile(file, matter.stringify("\n", data), "utf-8", "cms update");
    await fs.flush(); await fs.flush(); return NextResponse.json({ success: true, slug });
  } catch (e: any) {
    await fs.flush(); await fs.flush(); return NextResponse.json({ error: e.message }, { status: 500 });
  }
}