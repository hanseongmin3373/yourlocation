import { NextRequest, NextResponse } from "next/server";
import {
  isValidIp,
  lookupIp,
  normalizeIp,
  lookupFromIpApi,
  lookupFromIpWho,
} from "@/lib/geo";
import { lookupFromGeojs, lookupFromDbIp } from "@/lib/geo-supplementary";
import { lookupFromIp2Location } from "@/lib/geo-ip2location";
import { hasIpinfoToken, lookupFromIpinfo } from "@/lib/geo-ipinfo";
import { lookupCrowdIp, isLookupAbsorbEnabled } from "@/lib/crowd-ip-db";
import {
  hasIp2LocationIo,
  lookupFromIp2LocationIo,
  resolveIp2LocationIoKey,
} from "@/lib/geo-ip2location-io";
import { fetchMylocationAddress } from "@/lib/mylocation-fetch";
import {
  parseMylocationAddressParts,
  isMylocationBackfillEnabled,
} from "@/lib/mylocation-backfill";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

/**
 * IP 조회 파이프라인 진단 (읽기 전용).
 *
 * 각 소스(crowd DB · mylocation 백필 · ip-api · ipwho · geojs · ip2location ·
 * db-ip · ipinfo)의 원시 응답과 최종 lookupIp 결과를 나란히 반환해
 * "왜 다른 주소가 나오는지"를 운영/프리뷰에서 바로 진단한다.
 *
 * GEO_DEBUG_KEY 미설정 시 404 (운영에서 기본 비활성).
 * 사용: GET /api/ip/trace?key=<GEO_DEBUG_KEY>&ip=<IPv4>
 */
async function safe<T>(fn: () => Promise<T>): Promise<T | { error: string }> {
  try {
    return await fn();
  } catch (e) {
    return { error: e instanceof Error ? e.message : String(e) };
  }
}

function summarize(v: unknown) {
  if (!v || typeof v !== "object") return v;
  const d = v as Record<string, unknown>;
  // 좌표 소스 공통 형태 { data, point } 축약
  if ("point" in d || "data" in d) {
    const data = (d.data ?? {}) as Record<string, unknown>;
    const point = (d.point ?? {}) as Record<string, unknown>;
    return {
      city: data.city ?? null,
      region: data.region ?? null,
      country: data.countryCode ?? data.country ?? null,
      lat: point.lat ?? data.lat ?? null,
      lon: point.lon ?? data.lon ?? null,
      isp: data.isp ?? null,
      district: (data as { district?: unknown }).district ?? null,
    };
  }
  return v;
}

export async function GET(request: NextRequest) {
  const debugKey = process.env.GEO_DEBUG_KEY?.trim();
  if (!debugKey) {
    return new NextResponse("Not found", { status: 404 });
  }

  const sp = request.nextUrl.searchParams;
  const key = sp.get("key")?.trim();
  if (key !== debugKey) {
    return new NextResponse("Not found", { status: 404 });
  }

  const ipParam = sp.get("ip")?.trim();
  if (!ipParam || !isValidIp(ipParam)) {
    return NextResponse.json(
      { error: "올바른 IP 주소를 ?ip= 로 전달하세요." },
      { status: 400 },
    );
  }

  const queryIp = normalizeIp(ipParam);

  const [
    crowd,
    mylocation,
    ipApi,
    ipWho,
    geojs,
    ip2location,
    ip2locIo,
    dbip,
    ipinfo,
    final,
  ] = await Promise.all([
    safe(() => lookupCrowdIp(queryIp)),
    safe(async () => {
      const r = await fetchMylocationAddress(queryIp);
      return {
        ok: r.ok,
        rawAddress: r.address,
        hint: r.hint ?? null,
        parsed: r.address ? parseMylocationAddressParts(r.address) : null,
      };
    }),
    safe(() => lookupFromIpApi(queryIp)),
    safe(() => lookupFromIpWho(queryIp)),
    safe(() => lookupFromGeojs(queryIp)),
    safe(() => lookupFromIp2Location(queryIp)),
    safe(() =>
      hasIp2LocationIo()
        ? lookupFromIp2LocationIo(queryIp)
        : Promise.resolve(null),
    ),
    safe(() => lookupFromDbIp(queryIp)),
    safe(() =>
      hasIpinfoToken() ? lookupFromIpinfo(queryIp) : Promise.resolve(null),
    ),
    safe(() => lookupIp(queryIp)),
  ]);

  // IP2Location.io 원시 응답 진단 (null 반환 원인 — 키 오류/쿼터 등 확인)
  const ip2locIoRaw = await safe(async () => {
    const key = resolveIp2LocationIoKey();
    if (!key) return { skipped: "no key" };
    const r = await fetch(
      `https://api.ip2location.io/?key=${encodeURIComponent(key)}&ip=${encodeURIComponent(queryIp)}&format=json`,
      { cache: "no-store" },
    );
    const text = await r.text();
    let body: unknown;
    try {
      body = JSON.parse(text);
    } catch {
      body = text.slice(0, 300);
    }
    return { status: r.status, body };
  });

  let finalSummary: unknown = final;
  if (final && typeof final === "object" && !("error" in final)) {
    const f = final as unknown as Record<string, unknown>;
    finalSummary = {
      address: f.address ?? null,
      sido: f.sido ?? null,
      sigungu: f.sigungu ?? null,
      dong: f.dong ?? null,
      geoProvider: f.geoProvider ?? null,
      geoSources: f.geoSources ?? null,
      locationSource: f.locationSource ?? null,
      isVpn: f.isVpn ?? null,
      isHosting: f.isHosting ?? null,
      privacyServiceName: f.privacyServiceName ?? null,
      accuracyM: f.accuracyM ?? null,
      accuracyNote: f.accuracyNote ?? null,
      confidenceLevel: f.confidenceLevel ?? null,
      precisionScore: f.precisionScore ?? null,
    };
  }

  return NextResponse.json(
    {
      ip: queryIp,
      config: {
        ip2locationIo: hasIp2LocationIo(),
        ip2locationIoKeyInfo: (() => {
          const k = resolveIp2LocationIoKey();
          return k
            ? { len: k.length, prefix: k.slice(0, 4), suffix: k.slice(-4) }
            : null;
        })(),
        // 진단: "2location" 포함 환경변수 이름(값 제외) — 오타 확인용
        ip2locationIoEnvNames: Object.keys(process.env).filter((k) =>
          /2location/i.test(k),
        ),
        ipinfoToken: hasIpinfoToken(),
        mylocationBackfill: isMylocationBackfillEnabled(),
        lookupAbsorb: isLookupAbsorbEnabled(),
      },
      sources: {
        crowd,
        ip2locIo,
        ip2locIoRaw,
        mylocation,
        ipApi: summarize(ipApi),
        ipWho: summarize(ipWho),
        geojs: summarize(geojs),
        ip2location: summarize(ip2location),
        dbip,
        ipinfo: summarize(ipinfo),
      },
      final: finalSummary,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
