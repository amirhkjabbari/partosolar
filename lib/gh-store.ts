import fs from 'fs';
import nodePath from 'node:path';

const TOKEN = process.env.GITHUB_TOKEN || '';
const REPO = process.env.GITHUB_REPO || '';
const BRANCH = process.env.GITHUB_BRANCH || 'main';
export const isProd = !!TOKEN && !!REPO;

function rel(p: string): string {
  const cwd = process.cwd().split(nodePath.sep).join('/');
  return p.split(nodePath.sep).join('/').replace(cwd + '/', '');
}

async function ghFetch(urlPath: string, opts: RequestInit = {}): Promise<Response> {
  const res = await fetch('https://api.github.com/repos/' + REPO + '/contents/' + urlPath + '?ref=' + BRANCH, {
    headers: {
      Authorization: 'Bearer ' + TOKEN,
      'User-Agent': 'partosolar-cms',
      'Accept': 'application/vnd.github.v3+json',
      ...(opts.headers || {}),
    },
    cache: 'no-store',
    ...opts,
  });
  return res;
}

async function getSha(p: string): Promise<string | null> {
  const res = await ghFetch(rel(p));
  if (res.status === 404) return null;
  if (!res.ok) throw new Error('GitHub getSha ' + res.status);
  const j = await res.json();
  return j.sha;
}

export async function readFile(p: string): Promise<string> {
  if (!isProd) {
    return fs.readFileSync(p, 'utf-8');
  }
  const res = await ghFetch(rel(p));
  if (!res.ok) throw new Error('GitHub readFile ' + res.status + ' for ' + rel(p));
  const j = await res.json();
  return Buffer.from(j.content, 'base64').toString('utf-8');
}

export async function readDir(p: string): Promise<string[]> {
  if (!isProd) {
    return fs.readdirSync(p);
  }
  const res = await ghFetch(rel(p));
  if (!res.ok) throw new Error('GitHub readDir ' + res.status + ' for ' + rel(p));
  const j = await res.json();
  return Array.isArray(j) ? j.map((x: any) => x.name) : [];
}

export async function saveFile(p: string, content: string | Buffer, arg3: string, arg4?: string) {
  const message = arg4 || arg3;
  if (!isProd) {
    const d = nodePath.dirname(p);
    if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
    fs.writeFileSync(p, content);
    return;
  }
  const b64 = Buffer.isBuffer(content) ? content.toString('base64') : Buffer.from(content, 'utf-8').toString('base64');
  const sha = await getSha(rel(p));
  const body: Record<string, unknown> = { message, content: b64, branch: BRANCH };
  if (sha) body.sha = sha;
  const res = await fetch('https://api.github.com/repos/' + REPO + '/contents/' + rel(p), {
    method: 'PUT',
    headers: { Authorization: 'Bearer ' + TOKEN, 'User-Agent': 'partosolar-cms', 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error('GitHub save failed ' + res.status + ': ' + (await res.text()).slice(0, 200));
}

export async function removeFile(p: string, message: string) {
  if (!isProd) {
    if (fs.existsSync(p)) fs.unlinkSync(p);
    return;
  }
  const sha = await getSha(rel(p));
  if (!sha) return;
  const res = await fetch('https://api.github.com/repos/' + REPO + '/contents/' + rel(p), {
    method: 'DELETE',
    headers: { Authorization: 'Bearer ' + TOKEN, 'User-Agent': 'partosolar-cms', 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, sha, branch: BRANCH }),
  });
  if (!res.ok) throw new Error('GitHub delete failed ' + res.status);
}
