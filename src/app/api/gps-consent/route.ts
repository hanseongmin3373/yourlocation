import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getPreferredClientIp } from "@/lib/client-ip";

/** 동의 문구가 바뀌면 올려서 다시 동의를 받는다 (GpsConsentDialog와 함께) */
const CONSENT_VERSION = 1;

/**
 * IP는 반드시 서버가 본 접속 IP를 쓴다 — 클라이언트가 보낸 IP를 받으면
 * 남의 IP에 대신 동의할 수 있기 때문.
 */
function visitorIp(request: NextRequest): string | null {
  return getPreferredClientIp(request.headers);
}

export async function GET(request: NextRequest) {
  const ip = visitorIp(request);
  if (!ip) return NextResponse.json({ consented: false });
  try {
    const row = await prisma.gpsConsent.findUnique({ where: { ip } });
    return NextResponse.json({
      consented: Boolean(row && row.version >= CONSENT_VERSION),
      ip,
    });
  } catch (error) {
    console.error("gps consent read error", error);
    return NextResponse.json({ consented: false });
  }
}

export async function POST(request: NextRequest) {
  const ip = visitorIp(request);
  if (!ip) {
    return NextResponse.json({ success: false }, { status: 400 });
  }
  try {
    await prisma.gpsConsent.upsert({
      where: { ip },
      create: { ip, version: CONSENT_VERSION },
      update: { version: CONSENT_VERSION, consentedAt: new Date() },
    });
    return NextResponse.json({ success: true, ip });
  } catch (error) {
    console.error("gps consent write error", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}

/** 동의 철회 ('내 IP 등록 삭제') */
export async function DELETE(request: NextRequest) {
  const ip = visitorIp(request);
  if (!ip) return NextResponse.json({ success: true });
  try {
    await prisma.gpsConsent.deleteMany({ where: { ip } });
  } catch (error) {
    console.error("gps consent delete error", error);
  }
  return NextResponse.json({ success: true });
}
