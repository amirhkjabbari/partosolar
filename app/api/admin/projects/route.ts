import { NextResponse } from "next/server";
import fs from "@/lib/fs";
import { saveFile, removeFile, isProd } from '@/lib/gh-store';
import path from "path";
import matter from "gray-matter";

const PROJECTS_DIR = path.join(process.cwd(), "lib", "data", "projects");

export async function GET() {
  try {
    if (!fs.existsSync(PROJECTS_DIR)) if (!isProd) fs.mkdirSync(PROJECTS_DIR, { recursive: true });
    const files = fs.readdirSync(PROJECTS_DIR).filter((f: string) => f.endsWith(".md"));
    const projects = files.map((file: string) => {
      const { data, content } = matter(fs.readFileSync(path.join(PROJECTS_DIR, file), "utf-8"));
      return { id: file.replace(".md", ""), ...data, content };
    });
    await fs.flush(); await fs.flush(); return NextResponse.json({ projects });
  } catch (e: any) {
    await fs.flush(); await fs.flush(); return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, slug, location, year, capacity, type, description, images, status, featured } = body;
    if (!name || !slug) await fs.flush(); await fs.flush(); return NextResponse.json({ error: "Name and slug required" }, { status: 400 });
    const file = path.join(PROJECTS_DIR, slug + ".md");
    const data = { name, slug, location, year, capacity, type, description, images: images || [], status: status || "completed", featured: featured || false };
    await saveFile(file, matter.stringify("\n", data), "utf-8", "cms update");
    await fs.flush(); await fs.flush(); return NextResponse.json({ success: true, slug });
  } catch (e: any) {
    await fs.flush(); await fs.flush(); return NextResponse.json({ error: e.message }, { status: 500 });
  }
}