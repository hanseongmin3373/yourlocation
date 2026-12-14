import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

// 페이지가 클라이언트 컴포넌트라 메타데이터는 여기서 지정
export const metadata: Metadata = buildMetadata({
  title: "DNS 조회 — 도메인 IP·역방향(PTR) 조회",
  description:
    "도메인의 A·AAAA·MX·NS·CNAME 레코드와 IP 주소의 역방향(PTR) 호스트명을 무료로 조회합니다. 도메인이 어느 IP로 연결되는지 바로 확인하세요.",
  path: "/dns",
  keywords: ["DNS 조회", "도메인 IP 조회", "역방향 DNS", "PTR 조회", "MX 레코드 조회", "NS 조회"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
