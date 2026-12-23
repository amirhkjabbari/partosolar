import { NextResponse } from "next/server";
import fs from "@/lib/fs";
import { saveFile, removeFile, isProd } from '@/lib/gh-store';
import path from "path";
import matter from "gray-matter";

const PROJECTS_DIR = path.join(process.cwd(), "lib", "data", "projects");

export async function GET(req: Request, { params }: { params: { slug: string } }) {
  try {
    const file = path.join(PROJECTS_DIR, params.slug + ".md");
    if (!fs.existsSync(file)) await fs.flush(); await fs.flush(); return NextResponse.json({ error: "Not found" }, { status: 404 });
    const { data, content } = matter(fs.readFileSync(file, "utf-8"));
    await fs.flush(); await fs.flush(); return NextResponse.json({ project: { id: params.slug, ...data, content } });
  } catch (e: any) {
    await fs.flush(); await fs.flush(); return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: { params: { slug: string } }) {
  try {
    const body = await req.json();
    const file = path.join(PROJECTS_DIR, params.slug + ".md");
    if (!fs.existsSync(file)) await fs.flush(); await fs.flush(); return NextResponse.json({ error: "Not found" }, { status: 404 });
    const existing = matter(fs.readFileSync(file, "utf-8"));
    const data = { ...existing.data, ...body };
    await saveFile(file, matter.stringify("\n", data), "utf-8", "cms update");
    await fs.flush(); await fs.flush(); return NextResponse.json({ success: true });
  } catch (e: any) {
    await fs.flush(); await fs.flush(); return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: { slug: string } }) {
  try {
    const file = path.join(PROJECTS_DIR, params.slug + ".md");
    if (!fs.existsSync(file)) await fs.flush(); await fs.flush(); return NextResponse.json({ error: "Not found" }, { status: 404 });
    await removeFile(file, "cms delete");
    await fs.flush(); await fs.flush(); return NextResponse.json({ success: true });
  } catch (e: any) {
    await fs.flush(); await fs.flush(); return NextResponse.json({ error: e.message }, { status: 500 });
  }
}