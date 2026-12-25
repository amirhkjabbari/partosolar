import { NextRequest, NextResponse } from 'next/server';
const CLIENT_ID = 'Iv23liMT3loTSj2wUniH';
const CLIENT_SECRET = process.env.GITHUB_OAUTH_CLIENT_SECRET || '';
const REDIRECT_URI = 'https://partosolar.vercel.app/admin/';
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const res = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ client_id: CLIENT_ID, client_secret: CLIENT_SECRET, code: body.code, redirect_uri: REDIRECT_URI }),
  });
  const data = await res.json();
  return NextResponse.json({
    access_token: data.access_token,
    token_type: data.token_type || 'bearer',
    expires_in: data.expires_in || 0,
    refresh_token: data.refresh_token,
    refresh_token_expires_in: data.refresh_token_expires_in,
    created_at: Math.floor(Date.now() / 1000),
  });
}