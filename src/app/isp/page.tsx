import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import ToolGuide from "@/components/ToolGuide";
import { ISP_GUIDE } from "@/lib/tool-guides";
import IspTool from "./IspTool";

export const metadata: Metadata = buildMetadata({
  title: "ISP 조회 — IP 통신사·호스팅 업체 확인",
  description:
    "IP 주소가 어느 통신사(KT·SK브로드밴드·LG유플러스 등)나 호스팅·클라우드 업체에 속하는지 조회합니다. AS 번호·조직명·국가와 지역도 함께 확인할 수 있습니다.",
  path: "/isp",
  keywords: ["ISP 조회", "IP 통신사 조회", "IP 호스팅 조회", "AS 번호 조회", "IP 소유자 조회"],
});

export default function IspPage() {
  return <IspTool guide={<ToolGuide {...ISP_GUIDE} />} />;
}
