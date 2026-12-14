import type { Metadata } from "next";
import { headers } from "next/headers";
import HomePage from "@/components/HomePage";
import HomeGuide, { HOME_FAQ } from "@/components/HomeGuide";
import { faqPageLd } from "@/lib/structured-data";
import { getPreferredClientIp } from "@/lib/client-ip";
import { SITE_URL } from "@/lib/seo";

/** 홈 자기 정규화(canonical). 나머지 메타(제목·OG)는 layout에서 상속. */
export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
};

export default async function Page() {
  const headerList = await headers();
  const initialIp = getPreferredClientIp(headerList) ?? "";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageLd(HOME_FAQ)) }}
      />
      <HomePage initialIp={initialIp} guide={<HomeGuide />} />
    </>
  );
}
