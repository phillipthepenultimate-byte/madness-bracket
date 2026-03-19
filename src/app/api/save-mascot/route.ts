import { NextRequest, NextResponse } from "next/server";
import { writeFileSync, mkdirSync } from "fs";
import { join } from "path";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export async function OPTIONS() {
  return new NextResponse(null, { headers: corsHeaders });
}

export async function POST(request: NextRequest) {
  const { key, base64 } = await request.json();
  if (!key || !base64) {
    return NextResponse.json({ error: "Missing key or base64" }, { status: 400, headers: corsHeaders });
  }

  const dir = join(process.cwd(), "public", "mascots");
  mkdirSync(dir, { recursive: true });

  const buf = Buffer.from(base64, "base64");
  writeFileSync(join(dir, `${key}.jpg`), buf);

  return NextResponse.json({ ok: true, key, size: buf.length }, { headers: corsHeaders });
}
