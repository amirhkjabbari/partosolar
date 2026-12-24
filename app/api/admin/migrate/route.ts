export const dynamic = 'force-dynamic';
import { saveFile, removeFile, isProd } from '@/lib/gh-store';
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json({ error: "No blob token" }, { status: 400 });
  }
  
  const { put } = await import("@vercel/blob");
  const dataDir = path.join(process.cwd(), "lib/data");
  const files: string[] = [];
  
  function walk(dir: string, prefix: string) {
    for (const f of fs.readdirSync(dir)) {
      const fp = path.join(dir, f);
      const stat = fs.statSync(fp);
      if (stat.isDirectory()) {
        walk(fp, prefix + f + "/");
      } else if (f.endsWith(".md") || f.endsWith(".json")) {
        files.push(prefix + f);
      }
    }
  }
  
  walk(dataDir, "data/");
  
  const results = [];
  for (const rel of files) {
    const content = fs.readFileSync(path.join(process.cwd(), rel), "utf-8");
    const blob = await put(rel, content, { access: "public", allowOverwrite: true });
    results.push({ file: rel, url: blob.url });
  }
  
  return NextResponse.json({ migrated: results.length, files: results });
}