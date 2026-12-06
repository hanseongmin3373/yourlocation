/**
 * 네이버 클라우드 플랫폼(NCP) GeoLocation API.
 *
 * 한국 IP 1차 소스. 국내 유일의 IP 기반 위치 서비스로, 시/군/구/동(행정동 코드)과
 * 좌표·통신사를 직접 제공한다. 한국 시 단위 95%+·동 단위 73.7% 커버리지.
 *
 * - 모바일(3G/LTE) IP는 위치 미제공, VPN/NAT/Proxy는 정확도 낮음(공식 안내).
 * - 한국 리전 전용. 외국 IP는 반환하지 않으므로 ipinfo 등으로 fallback.
 *
 * 인증: NCP API Gateway signature v2 (HMAC-SHA256).
 *   StringToSign = "{method} {uri}\n{timestamp}\n{accessKey}"
 *   signature    = Base64(HMAC_SHA256(secretKey, StringToSign))
 */
import { createHmac } from "node:crypto";
import { toGeoCandidate, type GeoPointCandidate } from "./geo-fusion";
import { sanitizeGeoText } from "./geo-field-sanitize";

const NCP_BASE = "https://geolocation.apigw.ntruss.com";
const NCP_PATH = "/geolocation/v2/geoLocation";

export function hasNcpGeolocation(): boolean {
  return Boolean(
    process.env.NCP_ACCESS_KEY?.trim() && process.env.NCP_SECRET_KEY?.trim(),
  );
}

function makeSignature(
  method: string,
  uri: string,
  timestamp: string,
  accessKey: string,
  secretKey: string,
): string {
  const stringToSign = `${method} ${uri}\n${timestamp}\n${accessKey}`;
  return createHmac("sha256", secretKey).update(stringToSign).digest("base64");
}

export type NcpGeoResult = {
  country: string;
  sido?: string; // r1
  sigungu?: string; // r2
  dong?: string; // r3 (행정동)
  code?: string; // 행정동 코드
  lat?: number;
  lon?: number;
  net?: string; // 통신사
  point?: GeoPointCandidate;
  isKr: boolean;
};

interface NcpResponse {
  returnCode?: number;
  requestId?: string;
  geoLocation?: {
    country?: string;
    code?: string;
    r1?: string;
    r2?: string;
    r3?: string;
    lat?: number | string;
    long?: number | string;
    net?: string;
  };
}

function toNum(v: number | string | undefined): number | undefined {
  if (v == null) return undefined;
  const n = typeof v === "number" ? v : Number(v);
  return Number.isFinite(n) ? n : undefined;
}

export async function lookupFromNcpGeolocation(
  ip: string,
): Promise<NcpGeoResult | null> {
  const accessKey = process.env.NCP_ACCESS_KEY?.trim();
  const secretKey = process.env.NCP_SECRET_KEY?.trim();
  if (!accessKey || !secretKey) return null;

  // 쿼리 문자열은 서명·실제 요청에 동일하게 사용해야 한다.
  const query = `ip=${encodeURIComponent(ip)}&ext=t&enc=utf8&responseFormatType=json`;
  const uri = `${NCP_PATH}?${query}`;
  const timestamp = Date.now().toString();
  const signature = makeSignature("GET", uri, timestamp, accessKey, secretKey);

  try {
    const res = await fetch(`${NCP_BASE}${uri}`, {
      method: "GET",
      cache: "no-store",
      headers: {
        "x-ncp-apigw-timestamp": timestamp,
        "x-ncp-iam-access-key": accessKey,
        "x-ncp-apigw-signature-v2": signature,
        Accept: "application/json",
      },
    });
    if (!res.ok) return null;

    const json = (await res.json()) as NcpResponse;
    // returnCode 0 = 성공. 그 외(131000 No Entry 등)는 위치 없음.
    if (json.returnCode !== 0 || !json.geoLocation) return null;

    const g = json.geoLocation;
    const country = (g.country || "").toUpperCase();
    const isKr = country === "KR";
    const lat = toNum(g.lat);
    const lon = toNum(g.long);

    const sido = sanitizeGeoText(g.r1) || undefined;
    const sigungu = sanitizeGeoText(g.r2) || undefined;
    const dong = sanitizeGeoText(g.r3) || undefined;

    // 한국도 아니고 지역 정보도 없으면 쓸모 없음
    if (!isKr && !sido && !sigungu) return null;

    const point =
      lat != null && lon != null ? toGeoCandidate(lat, lon, "ncp") : null;

    return {
      country,
      sido,
      sigungu,
      dong,
      code: sanitizeGeoText(g.code) || undefined,
      lat,
      lon,
      net: sanitizeGeoText(g.net) || undefined,
      point: point ?? undefined,
      isKr,
    };
  } catch {
    return null;
  }
}
