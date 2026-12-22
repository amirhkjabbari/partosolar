import fs from "@/lib/fs";
import path from "path";
import matter from "gray-matter";
import BlockRenderer from "@/components/blocks/BlockRenderer";
import ContactForm from "@/components/contact/ContactForm";

export const dynamic = "force-dynamic";

export default async function ContactPage({ params }: { params: { locale: string } }) {
  const lang = params.locale === "fa" ? "fa" : "en";
  const file = path.join(process.cwd(), "lib", "data", "contact", "contact.md");
  let blocks: any[] = [];
  if (fs.existsSync(file)) {
    const { data } = matter(fs.readFileSync(file, "utf-8"));
    blocks = Array.isArray(data.blocks) ? data.blocks : [];
  }
  return (
    <main className="min-h-screen bg-[#0a1628] text-white pt-32 pb-16 px-6">
      <div className="max-w-4xl mx-auto">
        <BlockRenderer blocks={blocks} lang={lang} />
        <div className="mt-16">
          <ContactForm />
        </div>
      </div>
    </main>
  );
}