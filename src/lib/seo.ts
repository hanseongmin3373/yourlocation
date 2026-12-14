import type { Metadata } from "next";

/** 사이트 전역 SEO 상수 */
export const SITE_URL = "https://yourlocation.co.kr";
export const SITE_NAME = "YourLocation";

/**
 * 사이트맵 기본 페이지(홈·도구·약관)의 최종 수정일.
 * 내용을 실제로 바꿀 때만 갱신한다 — 매 요청마다 '지금'을 넣으면
 * 검색엔진이 lastmod 값을 신뢰하지 않게 된다.
 */
export const SITE_CONTENT_UPDATED = "2026-12-14";

/** 공유(카톡·페이스북·X·네이버) 썸네일 — 1200×630 */
export const OG_IMAGE = {
  url: `${SITE_URL}/og-image.png`,
  width: 1200,
  height: 630,
  alt: "YourLocation — IP 위치 조회",
  type: "image/png",
};

/** 경로 → 정규(canonical) 절대 URL */
export function canonicalUrl(path: string): string {
  if (!path || path === "/") return SITE_URL;
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${p.replace(/\/$/, "")}`;
}

export interface SeoInput {
  /** 페이지 고유 제목. 기본은 "%s | YourLocation" 템플릿이 적용됨 */
  title: string;
  description: string;
  /** 사이트 루트 기준 경로 (예: "/ip-location/torrent") */
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  /** true면 제목 템플릿을 적용하지 않고 그대로 사용 */
  absoluteTitle?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
}

/**
 * 모든 페이지의 메타데이터를 한 곳에서 생성(= 메타 자동화 핵심).
 * canonical·OpenGraph·Twitter·robots를 입력 하나로 일관되게 채운다.
 */
export function buildMetadata(input: SeoInput): Metadata {
  const url = canonicalUrl(input.path);
  const title = input.absoluteTitle ? { absolute: input.title } : input.title;

  return {
    title,
    description: input.description,
    keywords: input.keywords,
    alternates: { canonical: url },
    robots: input.noindex
      ? { index: false, follow: true }
      : undefined,
    openGraph: {
      type: input.type ?? "website",
      locale: "ko_KR",
      url,
      siteName: SITE_NAME,
      title: input.title,
      description: input.description,
      ...(input.publishedTime ? { publishedTime: input.publishedTime } : {}),
      ...(input.modifiedTime ? { modifiedTime: input.modifiedTime } : {}),
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: [OG_IMAGE.url],
    },
  };
}
