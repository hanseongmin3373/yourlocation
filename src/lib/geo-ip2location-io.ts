/**
 * IP2Location.io IP Geolocation API (호스티드).
 *
 * 기존 geo-ip2location.ts(로컬 BIN)와 별개. API 키 하나로 호출(서명 불필요).
 * 한국 IP에 대해 region/city + district(구/군) + is_proxy(VPN/프록시)를 제공.
 * NCP 종료 후 시/구 보강용 융합 소스로 사용.
 *
 * GET https://api.ip2location.io/?key={API_KEY}&ip={ip}&format=json
 */
import { toGeoCandidate, type GeoPointCandidate } from "./geo-fusion";
import { sanitizeGeoText } from "./geo-field-sanitize";

const BASE = "https://api.ip2location.io/";

// 이름 오타 방지: 흔한 변형 환경변수명을 모두 허용
const KEY_ENV_NAMES = [
  "IP2LOCATIONIO_API_KEY",
  "IP2LOCATION_IO_API_KEY",
  "IP2LOCATIONIO_KEY",
  "IP2LOCATION_IO_KEY",
  "IP2LOCATIONIO_APIKEY",
  "IP2LOCATION_IO_APIKEY",
];

export function resolveIp2LocationIoKey(): string {
  for (const name of KEY_ENV_NAMES) {
    const v = process.env[name]?.trim();
    if (v) return v;
  }
  return "";
}

export function hasIp2LocationIo(): boolean {
  return Boolean(resolveIp2LocationIoKey());
}

export type Ip2LocationIoResult = {
  countryCode?: string;
  region?: string; // region_name (시/도)
  city?: string; // city_name (시)
  district?: string; // district (구/군)
  lat?: number;
  lon?: number;
  zip?: string;
  isp?: string; // as / asn
  isProxy?: boolean;
  proxyType?: string;
  point?: GeoPointCandidate;
  isKr: boolean;
};

interface Ip2LocationIoResponse {
  ip?: string;
  country_code?: string;
  country_name?: string;
  region_name?: string;
  city_name?: string;
  district?: string | null;
  latitude?: number;
  longitude?: number;
  zip_code?: string;
  time_zone?: string;
  asn?: string;
  as?: string;
  is_proxy?: boolean;
  proxy_type?: string;
  error?: { error_code?: number; error_message?: string };
}

export async function lookupFromIp2LocationIo(
  ip: string,
): Promise<Ip2LocationIoResult | null> {
  const key = resolveIp2LocationIoKey();
  if (!key) return null;

  try {
    const res = await fetch(
      `${BASE}?key=${encodeURIComponent(key)}&ip=${encodeURIComponent(ip)}&format=json`,
      { cache: "no-store", headers: { Accept: "application/json" } },
    );
    if (!res.ok) return null;

    const json = (await res.json()) as Ip2LocationIoResponse;
    if (json.error || !json.country_code) return null;

    const countryCode = (json.country_code || "").toUpperCase();
    const isKr = countryCode === "KR";
    const lat =
      typeof json.latitude === "number" && Number.isFinite(json.latitude)
        ? json.latitude
        : undefined;
    const lon =
      typeof json.longitude === "number" && Number.isFinite(json.longitude)
        ? json.longitude
        : undefined;
    const point =
      lat != null && lon != null
        ? toGeoCandidate(lat, lon, "ip2location-io")
        : null;

    return {
      countryCode,
      region: sanitizeGeoText(json.region_name) || undefined,
      city: sanitizeGeoText(json.city_name) || undefined,
      district: sanitizeGeoText(json.district || undefined) || undefined,
      lat,
      lon,
      zip: sanitizeGeoText(json.zip_code) || undefined,
      isp: sanitizeGeoText(json.as || json.asn) || undefined,
      isProxy: json.is_proxy === true,
      proxyType: sanitizeGeoText(json.proxy_type) || undefined,
      point: point ?? undefined,
      isKr,
    };
  } catch {
    return null;
  }
}
