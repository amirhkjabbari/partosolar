import { NextResponse } from "next/server";
import fs from "@/lib/fs";
import { saveFile, removeFile, isProd } from '@/lib/gh-store';
import path from "path";

export async function GET() {
  try {
    const dataDir = path.join(process.cwd(), "lib", "data");
    const pages: any[] = [];
    const items = fs.readdirSync(dataDir);
    items.forEach((item: string) => {
      const itemPath = path.join(dataDir, item);
      if (fs.statSync(itemPath).isDirectory()) {
        const files = fs.readdirSync(itemPath).filter((f: string) => f.endsWith(".md"));
        if (files.length > 0) pages.push({ name: item, files });
      }
    });
    await fs.flush(); await fs.flush(); return NextResponse.json({ pages });
  } catch (e: any) {
    await fs.flush(); await fs.flush(); return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const pageName = body.pageName;
    if (!pageName) await fs.flush(); await fs.flush(); return NextResponse.json({ error: "Page name required" }, { status: 400 });
    const slug = pageName.toLowerCase().replace(/\s+/g, "-");
    const pageDir = path.join(process.cwd(), "lib", "data", slug);
    if (!fs.existsSync(pageDir)) if (!isProd) fs.mkdirSync(pageDir, { recursive: true });
    const filePath = path.join(pageDir, slug + ".md");
    if (!fs.existsSync(filePath)) {
      const content = "---\ntitle_en: \"" + pageName + "\"\ntitle_fa: \"" + pageName + "\"\nsubtitle_en: \"\"\nsubtitle_fa: \"\"\n---\n";
      await saveFile(filePath, content, "utf-8", "cms update");
    }
    await fs.flush(); await fs.flush(); return NextResponse.json({ success: true, slug });
  } catch (e: any) {
    await fs.flush(); await fs.flush(); return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
