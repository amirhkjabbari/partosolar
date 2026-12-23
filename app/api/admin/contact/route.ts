import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { saveFile, removeFile, isProd } from '@/lib/gh-store';
import fs from "@/lib/fs";
import path from "path";
import matter from "gray-matter";

const filePath = path.join(process.cwd(), "lib", "data", "contact", "contact.md");

export async function GET() {
  try {
    if (!fs.existsSync(filePath)) await fs.flush(); await fs.flush(); return NextResponse.json({ data: {} });
    const { data } = matter(fs.readFileSync(filePath, "utf-8"));
    await fs.flush(); await fs.flush(); return NextResponse.json({ data });
  } catch (e: any) {
    await fs.flush(); await fs.flush(); return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

function esc(s: string): string {
  return String(s || "").replace(/"/g, '\\"');
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = body.data || {};
    let fm = "---\n";
    fm += "hero_title_en: \"" + esc(data.hero_title_en) + "\"\n";
    fm += "hero_title_fa: \"" + esc(data.hero_title_fa) + "\"\n";
    fm += "hero_subtitle_en: \"" + esc(data.hero_subtitle_en) + "\"\n";
    fm += "hero_subtitle_fa: \"" + esc(data.hero_subtitle_fa) + "\"\n";
    fm += "hero_image: \"" + esc(data.hero_image) + "\"\n";
    fm += "\ncontact_info:\n";
    (Array.isArray(data.contact_info) ? data.contact_info : []).forEach((i: any) => {
      fm += "  - icon: " + (i.icon || "Mail") + "\n";
      fm += "    label_en: \"" + esc(i.label_en) + "\"\n";
      fm += "    label_fa: \"" + esc(i.label_fa) + "\"\n";
      fm += "    value_en: \"" + esc(i.value_en) + "\"\n";
      fm += "    value_fa: \"" + esc(i.value_fa) + "\"\n";
      fm += "    href: \"" + esc(i.href) + "\"\n";
    });
    fm += "\noffices:\n";
    (Array.isArray(data.offices) ? data.offices : []).forEach((o: any) => {
      fm += "  - flag: \"" + esc(o.flag) + "\"\n";
      fm += "    city_en: \"" + esc(o.city_en) + "\"\n";
      fm += "    city_fa: \"" + esc(o.city_fa) + "\"\n";
      fm += "    role_en: \"" + esc(o.role_en) + "\"\n";
      fm += "    role_fa: \"" + esc(o.role_fa) + "\"\n";
      fm += "    address_en: \"" + esc(o.address_en) + "\"\n";
      fm += "    address_fa: \"" + esc(o.address_fa) + "\"\n";
      fm += "    phone: \"" + esc(o.phone) + "\"\n";
      fm += "    whatsapp: \"" + esc(o.whatsapp) + "\"\n";
      fm += "    email: \"" + esc(o.email) + "\"\n";
      fm += "    working_hours: \"" + esc(o.working_hours) + "\"\n";
    });
    fm += "---\n";
    await saveFile(filePath, fm, "utf-8", "cms update");
    revalidatePath("/[locale]/contact");
    revalidatePath("/fa/contact");
    revalidatePath("/en/contact");
    await fs.flush(); await fs.flush(); return NextResponse.json({ success: true });
  } catch (e: any) {
    await fs.flush(); await fs.flush(); return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
