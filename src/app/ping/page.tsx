import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import ToolGuide from "@/components/ToolGuide";
import { PING_GUIDE } from "@/lib/tool-guides";
import PingTool from "./PingTool";

export const metadata: Metadata = buildMetadata({
  title: "Ping 테스트 — 서버·IP 응답 속도 확인",
  description:
    "IP 주소나 도메인을 입력해 서버가 응답하는지, 응답 시간(ms)이 얼마인지 확인하는 무료 온라인 Ping 테스트입니다. 443·80번 포트 TCP 연결로 측정합니다.",
  path: "/ping",
  keywords: ["Ping 테스트", "온라인 핑", "서버 응답 속도", "핑 확인", "IP 핑"],
});

export default function PingPage() {
  return <PingTool guide={<ToolGuide {...PING_GUIDE} />} />;
}
