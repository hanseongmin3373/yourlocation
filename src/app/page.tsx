import type { Metadata } from "next";
import { headers } from "next/headers";
import HomePage from "@/components/HomePage";
import { getPreferredClientIp } from "@/lib/client-ip";
import { SITE_URL } from "@/lib/seo";

/** 홈 자기 정규화(canonical). 나머지 메타(제목·OG)는 layout에서 상속. */
export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
};

export default async function Page() {
  const headerList = await headers();
  const initialIp = getPreferredClientIp(headerList) ?? "";

  return <HomePage initialIp={initialIp} />;
}
