/** 랜딩 페이지 콘텐츠 모델 (메타·본문·FAQ·내부링크를 데이터로 관리) */

export interface LandingSection {
  h2: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LandingFaq {
  q: string;
  a: string;
}

export interface LandingRelated {
  label: string;
  href: string;
}

export interface LandingEntry {
  /** URL 슬러그 */
  slug: string;
  /** 검색결과 제목 (템플릿 미적용, 그대로 사용) */
  metaTitle: string;
  /** 검색결과 설명(150자 내외 권장) */
  metaDescription: string;
  keywords: string[];
  /** 페이지 H1 */
  h1: string;
  /** H1 아래 도입 문단 */
  lede: string;
  /** breadcrumb·목록에 쓰는 짧은 라벨 */
  breadcrumbLabel: string;
  sections: LandingSection[];
  faq: LandingFaq[];
  related?: LandingRelated[];
  /** 최근 갱신일 (Article 구조화데이터용, ISO yyyy-mm-dd) */
  updated: string;
}
