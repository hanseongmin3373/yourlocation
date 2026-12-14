const CONSENT_KEY = "yourlocation_location_consent";

export type LocationConsent = "registered" | null;

export function getLocationConsent(): LocationConsent {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(CONSENT_KEY) === "registered" ? "registered" : null;
}

export function markLocationRegistered(): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(CONSENT_KEY, "registered");
}

export function clearLocationConsent(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(CONSENT_KEY);
}

/**
 * GPS 위치 이용 동의 — IP 단위.
 * 서버(/api/gps-consent)에 IP별로 저장되고, 이 브라우저에도 IP별로 캐시해
 * 같은 IP는 두 번째 방문부터 동의 창 없이 바로 GPS를 쓴다.
 */
const GPS_CONSENT_PREFIX = "yourlocation_gps_consent_v1:";

export function hasLocalGpsConsent(ip: string): boolean {
  if (typeof window === "undefined" || !ip) return false;
  try {
    return Boolean(localStorage.getItem(GPS_CONSENT_PREFIX + ip));
  } catch {
    return false;
  }
}

function markLocalGpsConsent(ip: string): void {
  try {
    localStorage.setItem(GPS_CONSENT_PREFIX + ip, new Date().toISOString());
  } catch {
    // 저장 불가(사생활 모드 등) — 서버 기록으로 대체
  }
}

/** 서버에 이 접속 IP의 동의 기록이 있는지 확인 (있으면 로컬에도 캐시) */
export async function fetchServerGpsConsent(ip: string): Promise<boolean> {
  try {
    const res = await fetch("/api/gps-consent", { cache: "no-store" });
    const json = (await res.json()) as { consented?: boolean };
    if (json.consented && ip) markLocalGpsConsent(ip);
    return Boolean(json.consented);
  } catch {
    return false;
  }
}

/** 동의 저장 — 서버(IP 기준) + 로컬 캐시 */
export async function saveGpsConsent(ip: string): Promise<void> {
  if (ip) markLocalGpsConsent(ip);
  try {
    await fetch("/api/gps-consent", { method: "POST" });
  } catch {
    // 서버 저장 실패해도 이번 이용은 진행 (로컬 캐시로 다음 방문 처리)
  }
}

/** 동의 철회 — 서버 기록과 로컬 캐시 모두 삭제 */
export async function clearGpsConsent(): Promise<void> {
  if (typeof window !== "undefined") {
    try {
      for (let i = localStorage.length - 1; i >= 0; i--) {
        const k = localStorage.key(i);
        if (k?.startsWith(GPS_CONSENT_PREFIX)) localStorage.removeItem(k);
      }
    } catch {
      // ignore
    }
  }
  try {
    await fetch("/api/gps-consent", { method: "DELETE" });
  } catch {
    // ignore
  }
}
