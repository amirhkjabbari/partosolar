import fsReal from "fs";
import path from "path";
import { put, list, del } from "@vercel/blob";

const USE_BLOB = !!process.env.BLOB_READ_WRITE_TOKEN;
const PREFIX = "data";
const cache = new Map<string, Buffer>();
const dirty = new Set<string>();
const deleted = new Set<string>();
let preloaded = false;

function isManaged(p: string): boolean {
  if (!USE_BLOB) return false;
  const rel = path.relative(process.cwd(), p).replace(/\\/g, "/");
  return rel.startsWith("lib/data/");
}
function keyOf(p: string): string {
  return path.relative(process.cwd(), p).replace(/\\/g, "/");
}

export async function preload(): Promise<void> {
  if (!USE_BLOB || preloaded) return;
  try {
    let cursor: string | undefined;
    do {
      const res = await list({ prefix: PREFIX, cursor });
      for (const b of res.blobs) {
        const r = await fetch(b.url);
        const buf = Buffer.from(await r.arrayBuffer());
        cache.set(b.pathname.slice(PREFIX.length + 1), buf);
      }
      cursor = res.hasMore ? res.cursor : undefined;
    } while (cursor);
    preloaded = true;
  } catch (e) {}
}

const shim = {
  existsSync(p: string): boolean {
    if (!isManaged(p)) return fsReal.existsSync(p);
    const k = keyOf(p);
    if (deleted.has(k)) return false;
    return cache.has(k);
  },
  readFileSync(p: string, enc?: any): any {
    if (!isManaged(p)) return fsReal.readFileSync(p, enc);
    const v = cache.get(keyOf(p));
    if (v === undefined) return fsReal.readFileSync(p, enc);
    return enc ? v.toString(enc) : v;
  },
  readdirSync(p: string): string[] {
    if (!isManaged(p)) return fsReal.readdirSync(p);
    const dir = keyOf(p);
    const set = new Set<string>();
    for (const k of cache.keys()) {
      if (k.startsWith(dir + "/")) {
        const rest = k.slice(dir.length + 1);
        if (rest && !rest.includes("/")) set.add(rest);
      }
    }
    return Array.from(set);
  },
  writeFileSync(p: string, data: any, enc?: any): void {
    if (!isManaged(p)) { fsReal.writeFileSync(p, data, enc); return; }
    const k = keyOf(p);
    cache.set(k, Buffer.isBuffer(data) ? data : Buffer.from(String(data), enc || "utf-8"));
    deleted.delete(k);
    dirty.add(k);
  },
  unlinkSync(p: string): void {
    if (!isManaged(p)) { fsReal.unlinkSync(p); return; }
    const k = keyOf(p);
    cache.delete(k);
    deleted.add(k);
    dirty.delete(k);
  },
  mkdirSync(): void {},
  async flush(): Promise<void> {
    if (!USE_BLOB) return;
    for (const k of dirty) {
      const v = cache.get(k);
      if (v) await put(PREFIX + "/" + k, v, { access: "public", allowOverwrite: true });
    }
    for (const k of deleted) {
      const res = await list({ prefix: PREFIX + "/" + k });
      for (const b of res.blobs) await del(b.url);
    }
    dirty.clear();
    deleted.clear();
  },
};

export default shim;
