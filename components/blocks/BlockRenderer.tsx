import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Block } from "@/lib/blocks/types";

const tx = (v: any, lang: string) => (v && typeof v === "object" ? (v[lang] || v.en) : v) || "";

export default function BlockRenderer({ blocks, lang }: { blocks: Block[]; lang: string }) {
  return (
    <div className="space-y-16">
      {blocks.map((b) => {
        const a = b.attrs || {};
        switch (b.type) {
          case "hero":
            return (
              <section key={b.id} className="text-center py-20">
                <h1 className="text-4xl md:text-6xl font-black mb-2">{tx(a.title, lang)}</h1>
                {tx(a.title2, lang) && <h2 className="text-4xl md:text-6xl font-black text-[#f4a261]">{tx(a.title2, lang)}</h2>}
                {tx(a.subtitle, lang) && <p className="text-lg text-gray-300 mt-6 max-w-2xl mx-auto">{tx(a.subtitle, lang)}</p>}
              </section>
            );
          case "heading": {
            const H: any = a.level || "h2";
            return <H key={b.id} className="text-3xl md:text-4xl font-bold text-center">{tx(a.text, lang)}</H>;
          }
          case "paragraph":
            return (
              <div key={b.id} dir={lang === "fa" ? "rtl" : "ltr"} className="prose prose-invert max-w-none text-lg leading-8">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{tx(a.content, lang)}</ReactMarkdown>
              </div>
            );
          case "image":
            return (
              <figure key={b.id} className="text-center">
                {a.src && <img src={a.src} alt={tx(a.alt, lang)} className="mx-auto rounded-lg max-h-[500px] object-cover" />}
                {tx(a.caption, lang) && <figcaption className="text-gray-400 mt-2">{tx(a.caption, lang)}</figcaption>}
              </figure>
            );
          case "gallery":
            return (
              <div key={b.id}>
                {tx(a.title, lang) && <h3 className="text-2xl font-bold mb-6 text-center">{tx(a.title, lang)}</h3>}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {(a.images || []).map((im: any, i: number) => (
                    <figure key={i}>
                      <img src={im.src} alt={im.alt || ""} className="rounded-lg h-48 w-full object-cover" />
                      {im.caption && <figcaption className="text-sm text-gray-400 mt-1">{im.caption}</figcaption>}
                    </figure>
                  ))}
                </div>
              </div>
            );
          case "list": {
            const L: any = a.ordered === "yes" ? "ol" : "ul";
            return (
              <L key={b.id} className="list-disc pr-6 space-y-2 text-lg">
                {(a.items || []).map((it: any, i: number) => <li key={i}>{tx(it.text, lang)}</li>)}
              </L>
            );
          }
          case "quote":
            return (
              <blockquote key={b.id} className="border-r-4 border-[#f4a261] pr-6 py-2 text-xl italic text-gray-300">
                "{tx(a.text, lang)}"
                {tx(a.author, lang) && <footer className="text-base text-gray-500 mt-2">— {tx(a.author, lang)}</footer>}
              </blockquote>
            );
          case "stats":
            return (
              <div key={b.id} className="text-center">
                {tx(a.title, lang) && <h3 className="text-2xl font-bold mb-8">{tx(a.title, lang)}</h3>}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {(a.items || []).map((it: any, i: number) => (
                    <div key={i}>
                      <div className="text-4xl font-black text-[#f4a261]">{it.value}</div>
                      <div className="text-gray-400 mt-1">{tx(it.label, lang)}</div>
                    </div>
                  ))}
                </div>
              </div>
            );
          case "cards":
            return (
              <div key={b.id} className="text-center">
                {tx(a.title, lang) && <h3 className="text-2xl font-bold mb-8">{tx(a.title, lang)}</h3>}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {(a.items || []).map((it: any, i: number) => (
                    <div key={i} className="bg-[#1a2a44] rounded-xl p-6 text-right">
                      <div className="text-3xl mb-3">{it.icon}</div>
                      <h4 className="text-xl font-bold mb-2">{tx(it.title, lang)}</h4>
                      <p className="text-gray-400">{tx(it.desc, lang)}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          case "cta":
            return (
              <section key={b.id} className="text-center bg-gradient-to-br from-[#071426] to-[#0c2038] rounded-2xl py-16 px-6">
                <h3 className="text-3xl font-bold mb-3">{tx(a.title, lang)}</h3>
                {tx(a.subtitle, lang) && <p className="text-gray-300 mb-8 max-w-xl mx-auto">{tx(a.subtitle, lang)}</p>}
                {tx(a.btn, lang) && <a href={a.href || "/contact"} className="inline-block px-8 py-3 bg-[#f4a261] text-black font-bold rounded-full">{tx(a.btn, lang)}</a>}
              </section>
            );
          case "contact_info":
            return (
              <div key={b.id} className="text-center">
                {tx(a.title, lang) && <h3 className="text-2xl font-bold mb-8">{tx(a.title, lang)}</h3>}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {(a.items || []).map((it: any, i: number) => (
                    <div key={i} className="bg-[#1a2a44] rounded-xl p-6">
                      <div className="text-3xl mb-3">{it.icon}</div>
                      <div className="text-sm text-gray-400">{tx(it.label, lang)}</div>
                      <a href={it.href || "#"} className="text-lg font-semibold hover:text-[#f4a261]">{it.value}</a>
                    </div>
                  ))}
                </div>
              </div>
            );
          case "offices":
            return (
              <div key={b.id} className="text-center">
                {tx(a.title, lang) && <h3 className="text-2xl font-bold mb-8">{tx(a.title, lang)}</h3>}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {(a.items || []).map((it: any, i: number) => (
                    <div key={i} className="bg-[#1a2a44] rounded-xl p-6 text-right">
                      <h4 className="text-xl font-bold mb-3">{tx(it.city, lang)}</h4>
                      <p className="text-gray-400 mb-2">{tx(it.address, lang)}</p>
                      <p className="text-sm">📞 {it.phone}</p>
                      <p className="text-sm">📧 {it.email}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          case "separator":
            return <hr key={b.id} className="border-gray-700" />;
          default:
            return null;
        }
      })}
    </div>
  );
}