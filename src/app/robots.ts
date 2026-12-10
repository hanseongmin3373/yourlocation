import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

/**
 * 동적 robots.txt (= public/robots.txt 대체).
 * 색인 가치가 없는 관리·API·인증·개인 영역은 크롤링에서 제외하고,
 * sitemap 위치를 알린다.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/", "/auth/", "/my"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
