"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { BLOCKS, defaultAttrs } from "@/lib/blocks/registry";
import { FieldRenderer } from "./Fields";

const uid = () => Math.random().toString(36).slice(2, 9);
const inp = "w-full px-3 py-2 bg-[#1a2a44] rounded border border-gray-600 text-white";

export default function BlockEditor() {
  const { slug } = useParams();
  const router = useRouter();
  const [blocks, setBlocks] = useState<any[]>([]);
  const [legacy, setLegacy] = useState<any>({});
  const [msg, setMsg] = useState("");
  const [showAdd, setShowAdd] = useState(false);

  useEffect(() => {
    fetch("/api/admin/page/" + slug).then((r) => r.json()).then((j) => {
      const d = j.data || {};
      setLegacy(d);
      setBlocks(Array.isArray(d.blocks) ? d.blocks : []);
    });
  }, [slug]);

  const setAttr = (i: number, key: string, v: any) =>
    setBlocks(blocks.map((b, j) => (j === i ? { ...b, attrs: { ...b.attrs, [key]: v } } : b)));
  const move = (i: number, d: number) => {
    const a = [...blocks];
    const t = a[i];
    a[i] = a[i + d];
    a[i + d] = t;
    setBlocks(a);
  };
  const add = (type: string) => {
    setBlocks([...blocks, { id: uid(), type, attrs: defaultAttrs(type) }]);
    setShowAdd(false);
  };
  const save = async () => {
    const res = await fetch("/api/admin/page/" + slug, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: { ...legacy, blocks } }),
    });
    const j = await res.json();
    setMsg(j.success ? "Saved!" : "Error: " + j.error);
    setTimeout(() => setMsg(""), 2000);
  };

  return (
    <div className="min-h-screen bg-[#0a1628] text-white p-8" dir="rtl">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Edit: {String(slug)}</h1>
          <button onClick={save} className="px-5 py-2 bg-[#f4a261] text-black font-bold rounded">Save</button>
        </div>
        {msg && <div className="mb-4 p-3 bg-[#1a2a44] rounded">{msg}</div>}

        {blocks.length === 0 && (
          <div className="mb-4 p-4 bg-[#1a2a44] rounded text-gray-400">No blocks yet. Click below to add.</div>
        )}

        {blocks.map((b, i) => {
          const def = BLOCKS.find((x) => x.type === b.type);
          return (
            <div key={b.id} className="mb-4 border border-gray-700 rounded-lg overflow-hidden">
              <div className="flex justify-between items-center bg-[#1a2a44] px-4 py-2">
                <span className="font-semibold">{def?.icon} {def?.name}</span>
                <div className="flex gap-2 text-sm">
                  <button onClick={() => i > 0 && move(i, -1)} className="px-2">Up</button>
                  <button onClick={() => i < blocks.length - 1 && move(i, 1)} className="px-2">Down</button>
                  <button onClick={() => setBlocks(blocks.filter((_, j) => j !== i))} className="px-2 text-red-400">Del</button>
                </div>
              </div>
              <div className="p-4 space-y-4">
                {(def?.fields || []).map((f) => (
                  <div key={f.key}>
                    <label className="block text-xs text-gray-400 mb-1">{f.label}</label>
                    <FieldRenderer field={f} value={b.attrs[f.key]} onChange={(v) => setAttr(i, f.key, v)} />
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        <div className="relative">
          <button onClick={() => setShowAdd(!showAdd)} className="w-full py-3 border-2 border-dashed border-gray-600 rounded-lg text-gray-400 hover:border-[#f4a261] hover:text-[#f4a261]">+ Add Block</button>
          {showAdd && (
            <div className="mt-2 grid grid-cols-2 md:grid-cols-4 gap-2">
              {BLOCKS.map((d) => (
                <button key={d.type} onClick={() => add(d.type)} className="p-3 bg-[#1a2a44] rounded hover:bg-[#2a3a54] text-sm">{d.icon} {d.name}</button>
              ))}
            </div>
          )}
        </div>

        <button onClick={() => router.push("/manage")} className="mt-6 text-gray-400 hover:text-white">Back</button>
      </div>
    </div>
  );
}