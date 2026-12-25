import { NextResponse } from 'next/server';
export async function GET() {
  return NextResponse.json({ message: "proxy is alive" });
}
export async function POST() {
  return NextResponse.json({ message: "proxy is alive" });
}