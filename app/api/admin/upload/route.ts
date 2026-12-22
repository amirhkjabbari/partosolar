import { NextResponse } from "next/server";
import { put } from "@vercel/blob";

export async function POST(req: Request) {
  try {
    const form = await req.formData();
    const file = form.get("file") as File | null;
    if (!file) return NextResponse.json({ error: "No file" }, { status: 400 });
    const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
    const safe = ["jpg", "jpeg", "png", "webp", "gif", "svg", "mp4", "webm"];
    if (!safe.includes(ext)) return NextResponse.json({ error: "Bad type" }, { status: 400 });
    const buf = Buffer.from(await file.arrayBuffer());
    const name = Date.now() + "_" + Math.round(Math.random() * 1e6) + "." + ext;
    if (process.env.BLOB_READ_WRITE_TOKEN) {
      const blob = await put("uploads/" + name, buf, { access: "public", allowOverwrite: true });
      return NextResponse.json({ url: blob.url });
    }
    const fs = require("fs");
    const path = require("path");
    const dir = path.join(process.cwd(), "public", "uploads");
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, name), buf);
    return NextResponse.json({ url: "/uploads/" + name });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
