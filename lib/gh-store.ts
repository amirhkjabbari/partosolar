import fs from 'fs';
import nodePath from 'path';

const TOKEN = process.env.GITHUB_TOKEN || '';
const REPO = process.env.GITHUB_REPO || '';
const BRANCH = process.env.GITHUB_BRANCH || 'main';
export const isProd = !!TOKEN && !!REPO;

function rel(p: string): string {
  const cwd = process.cwd().split(nodePath.sep).join('/');
  return p.split(nodePath.sep).join('/').replace(cwd + '/', '');
}

async function getSha(p: string): Promise<string | null> {
  const res = await fetch('https://api.github.com/repos/' + REPO + '/contents/' + p + '?ref=' + BRANCH, {
    headers: { Authorization: 'Bearer ' + TOKEN, 'User-Agent': 'partosolar-cms' },
    cache: 'no-store',
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error('GitHub getSha ' + res.status);
  const j = await res.json();
  return j.sha;
}

// Accept 3 or 4 args (ignore encoding if provided)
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
