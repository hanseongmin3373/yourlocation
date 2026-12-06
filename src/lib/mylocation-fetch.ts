/**
 * mylocation.co.kr 공개 IP 검색 (WebForms)
 */

const BASE = "https://www.mylocation.co.kr/";
const FETCH_OPTS: RequestInit = {
  cache: "no-store",
  headers: {
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    Accept: "text/html,application/xhtml+xml",
    "Accept-Language": "ko-KR,ko;q=0.9",
  },
};

function parseHidden(html: string, name: string): string {
  const m = html.match(new RegExp(`name="${name}"[^>]*value="([^"]*)"`, "i"));
  return m?.[1] ?? "";
}

function parseLbAddr(html: string): string | null {
  const m = html.match(/id="lbAddr"[^>]*>([^<]*)</i);
  const text = m?.[1]?.trim().replace(/&nbsp;/g, " ") || "";
  return text.length > 1 ? text : null;
}

export type MylocationFetchResult = {
  ok: boolean;
  address: string | null;
  hint?: string;
  /** mylocation 서버 장애·차단·폼 미적용 등 일시적 실패 (캐시 금지, 재시도 대상) */
  transient?: boolean;
};

export async function fetchMylocationAddress(
  ip: string,
): Promise<MylocationFetchResult> {
  try {
    const getRes = await fetch(BASE, { ...FETCH_OPTS, redirect: "follow" });
    const getHtml = await getRes.text();
    if (!getRes.ok) {
      // 503(앱풀 다운)·5xx·429·403 등 — mylocation 서버 문제. 캐시 금지.
      return {
        ok: false,
        address: null,
        hint: `http ${getRes.status} (get)`,
        transient: true,
      };
    }
    const beforeAddr = parseLbAddr(getHtml);
    const cookie = getRes.headers.getSetCookie?.()?.join("; ") || "";

    const body = new URLSearchParams({
      __EVENTTARGET: "",
      __EVENTARGUMENT: "",
      __VIEWSTATE: parseHidden(getHtml, "__VIEWSTATE"),
      __VIEWSTATEGENERATOR: parseHidden(getHtml, "__VIEWSTATEGENERATOR"),
      __EVENTVALIDATION: parseHidden(getHtml, "__EVENTVALIDATION"),
      txtAddr: ip,
      "btnAddr2.x": "12",
      "btnAddr2.y": "10",
    });

    const postHeaders: HeadersInit = {
      ...FETCH_OPTS.headers,
      "Content-Type": "application/x-www-form-urlencoded",
      Referer: BASE,
      Origin: "https://www.mylocation.co.kr",
      ...(cookie ? { Cookie: cookie } : {}),
    };

    const postRes = await fetch(BASE, {
      method: "POST",
      headers: postHeaders,
      body: body.toString(),
      redirect: "follow",
      cache: "no-store",
    });
    const postHtml = await postRes.text();
    if (!postRes.ok) {
      return {
        ok: false,
        address: null,
        hint: `http ${postRes.status} (post)`,
        transient: true,
      };
    }
    const address = parseLbAddr(postHtml);
    const submitted =
      postHtml.includes(`value="${ip}"`) ||
      postHtml.includes(`value='${ip}'`);

    if (!address) {
      // submitted=true → 폼은 적용됐으나 주소 없음 = 진짜 미보유(캐시 OK).
      // submitted=false → 검색이 반영 안 됨 = 폼 변경·차단 가능성(캐시 금지).
      return {
        ok: false,
        address: null,
        hint: submitted ? "empty lbAddr" : "search not applied",
        transient: !submitted,
      };
    }
    if (beforeAddr && address === beforeAddr) {
      return { ok: false, address: null, hint: "unchanged lbAddr (no DB hit)" };
    }

    return { ok: true, address: cleanMylocationAddress(address) };
  } catch {
    return { ok: false, address: null, hint: "fetch error", transient: true };
  }
}

/** 괄호 메모·공백 정리 */
export function cleanMylocationAddress(raw: string): string {
  return raw
    .replace(/\s*\([^)]*\)\s*/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
