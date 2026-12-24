import { NextRequest, NextResponse } from 'next/server';
export const dynamic = 'force-dynamic';
const CLIENT_ID = '0v231iUUDXMWBKb14LnI';
const REDIRECT_URI = 'https://partosolar.vercel.app/admin/';
export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const gh = new URL('https://github.com/login/oauth/authorize');
  gh.searchParams.set('client_id', CLIENT_ID);
  gh.searchParams.set('scope', url.searchParams.get('scope') || 'repo user:email');
  gh.searchParams.set('state', url.searchParams.get('state') || '');
  gh.searchParams.set('redirect_uri', REDIRECT_URI);
  return NextResponse.redirect(gh.toString());
}