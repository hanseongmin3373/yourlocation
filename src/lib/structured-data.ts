import { SITE_URL, SITE_NAME, canonicalUrl } from "./seo";

/**
 * JSON-LD(구조화 데이터) 빌더 모음.
 * 검색엔진이 페이지 의미를 이해하고 리치 결과(FAQ·breadcrumb 등)로
 * 노출할 수 있게 한다. 반환값은 <script type="application/ld+json">에 넣는다.
 */

type Json = Record<string, unknown>;

export function organizationLd(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    description:
      "IP 주소로 국내 위치(시·군·구·동)와 통신사·관할을 조회하는 IP 위치 조회 서비스",
  };
}

export function websiteLd(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "ko-KR",
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function breadcrumbLd(items: BreadcrumbItem[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: canonicalUrl(it.path),
    })),
  };
}

export interface FaqItem {
  q: string;
  a: string;
}

export function faqPageLd(faqs: FaqItem[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export interface ArticleLdInput {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
}

export function articleLd(input: ArticleLdInput): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.headline,
    description: input.description,
    inLanguage: "ko-KR",
    mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl(input.path) },
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.svg` },
    },
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
  };
}

/** 여러 JSON-LD를 하나의 script 문자열로 합친다 */
export function jsonLdScript(...blocks: Json[]): string {
  return JSON.stringify(blocks.length === 1 ? blocks[0] : blocks);
}
