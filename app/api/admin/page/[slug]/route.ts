import { NextResponse } from "next/server";
import fs from "@/lib/fs";
import path from "path";
import matter from "gray-matter";

export async function GET(req: Request, { params }: { params: { slug: string } }) {
  try {
    const slug = params.slug;
    const dir = path.join(process.cwd(), "lib", "data", slug);
    const file = path.join(dir, slug + ".md");
    if (!fs.existsSync(file)) {
      const def = { title_en: slug, title_fa: slug, subtitle_en: "", subtitle_fa: "", body_en: "", body_fa: "" };
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(file, matter.stringify("\n", def), "utf-8");
      await fs.flush(); await fs.flush(); return NextResponse.json({ data: def, created: true });
    }
    const { data } = matter(fs.readFileSync(file, "utf-8"));
    await fs.flush(); await fs.flush(); return NextResponse.json({ data });
  } catch (e: any) {
    await fs.flush(); await fs.flush(); return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function POST(req: Request, { params }: { params: { slug: string } }) {
  try {
    const slug = params.slug;
    const body = await req.json();
    const dir = path.join(process.cwd(), "lib", "data", slug);
    fs.mkdirSync(dir, { recursive: true });
    const file = path.join(dir, slug + ".md");
    fs.writeFileSync(file, matter.stringify("\n", body.data || {}), "utf-8");
    await fs.flush(); await fs.flush(); return NextResponse.json({ success: true });
  } catch (e: any) {
    await fs.flush(); await fs.flush(); return NextResponse.json({ error: e.message }, { status: 500 });
  }
}