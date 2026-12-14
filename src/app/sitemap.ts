import type { MetadataRoute } from "next";
import { SITE_URL, SITE_CONTENT_UPDATED } from "@/lib/seo";
import { LANDING_USE_CASES } from "@/lib/landing/use-cases";
import { LANDING_ISPS } from "@/lib/landing/isps";

/**
 * 동적 sitemap — 정적 페이지 + 랜딩(용도·ISP)을 자동 포함.
 * 랜딩을 추가하면 데이터만 넣어도 sitemap에 자동 반영된다.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  // 고정 날짜 — 내용이 바뀔 때만 seo.ts의 SITE_CONTENT_UPDATED를 갱신
  const now = new Date(SITE_CONTENT_UPDATED);

  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: now, changeFrequency: "weekly", priority: 1 },
    {
      url: `${SITE_URL}/ip-location`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/dns`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/ping`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/isp`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/legal/terms`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/legal/privacy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const useCases: MetadataRoute.Sitemap = LANDING_USE_CASES.map((e) => ({
    url: `${SITE_URL}/ip-location/${e.slug}`,
    lastModified: new Date(e.updated),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const isps: MetadataRoute.Sitemap = LANDING_ISPS.map((e) => ({
    url: `${SITE_URL}/isp/${e.slug}`,
    lastModified: new Date(e.updated),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticPages, ...useCases, ...isps];
}
